package com.devconnect.backend;

import com.devconnect.backend.dto.CommentRequestDTO;
import com.devconnect.backend.dto.LoginRequestDTO;
import com.devconnect.backend.dto.PostRequestDTO;
import com.devconnect.backend.dto.ProjectRequestDTO;
import com.devconnect.backend.dto.RefreshTokenRequestDTO;
import com.devconnect.backend.dto.SendMessageRequestDTO;
import com.devconnect.backend.dto.UserProfileUpdateDTO;
import com.devconnect.backend.dto.UserRequestDTO;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class DevConnectIntegrationTest {

    @Autowired
    private WebApplicationContext context;

    private final ObjectMapper objectMapper = new ObjectMapper();
    private MockMvc mockMvc;

    @BeforeEach
    void setup() {
        mockMvc = MockMvcBuilders
                .webAppContextSetup(context)
                .apply(springSecurity())
                .build();
    }

    private JsonNode registerUser(String name, String email, String password) throws Exception {
        UserRequestDTO dto = new UserRequestDTO();
        dto.setFullName(name);
        dto.setEmail(email);
        dto.setPassword(password);
        dto.setRole("Full Stack Developer");
        dto.setLocation("Bengaluru");
        dto.setSkills("Java, Spring Boot, React");

        MvcResult result = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.accessToken").isNotEmpty())
                .andExpect(jsonPath("$.refreshToken").isNotEmpty())
                .andExpect(jsonPath("$.user.email").value(email.toLowerCase()))
                .andReturn();

        return objectMapper.readTree(result.getResponse().getContentAsString());
    }

    @Test
    void unauthenticatedAccessReturns401() throws Exception {
        mockMvc.perform(get("/api/users/me"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.success").value(false));
    }

    @Test
    void fullWorkflowAuthProfilePostsLikesCommentsConnectionsDashboard() throws Exception {
        // 1. Register two developers
        JsonNode aliceAuth = registerUser("Alice Dev", "alice@devconnect.test", "secret123");
        JsonNode bobAuth = registerUser("Bob Engineer", "bob@devconnect.test", "secret456");

        String aliceToken = aliceAuth.get("accessToken").asText();
        String aliceRefresh = aliceAuth.get("refreshToken").asText();
        long aliceId = aliceAuth.get("user").get("id").asLong();

        String bobToken = bobAuth.get("accessToken").asText();
        long bobId = bobAuth.get("user").get("id").asLong();

        // Duplicate registration -> 409 Conflict
        UserRequestDTO dup = new UserRequestDTO();
        dup.setFullName("Alice Two");
        dup.setEmail("alice@devconnect.test");
        dup.setPassword("secret123");
        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dup)))
                .andExpect(status().isConflict());

        // Login with wrong password -> 401
        LoginRequestDTO badLogin = new LoginRequestDTO();
        badLogin.setEmail("alice@devconnect.test");
        badLogin.setPassword("wrongpass");
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(badLogin)))
                .andExpect(status().isUnauthorized());

        // Refresh token -> 200
        mockMvc.perform(post("/api/auth/refresh")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(new RefreshTokenRequestDTO(aliceRefresh))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.accessToken").isNotEmpty());

        // 2. Update Alice's profile
        UserProfileUpdateDTO update = new UserProfileUpdateDTO();
        update.setBio("Building scalable backends with Spring Boot");
        update.setSkills(List.of("Java", "Spring Boot", "MySQL", "React"));
        update.setGithubUrl("https://github.com/alicedev");
        update.setLinkedinUrl("https://linkedin.com/in/alicedev");
        update.setPortfolioUrl("https://alicedev.io");

        mockMvc.perform(put("/api/users/me")
                        .header("Authorization", "Bearer " + aliceToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(update)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.bio").value("Building scalable backends with Spring Boot"))
                .andExpect(jsonPath("$.githubUrl").value("https://github.com/alicedev"))
                .andExpect(jsonPath("$.skills.length()").value(4));

        // 3. Alice creates a post
        PostRequestDTO newPost = PostRequestDTO.builder()
                .caption("Just shipped DevConnect v2!")
                .code("System.out.println(\"Hello DevConnect\");")
                .language("Java")
                .tags(List.of("Java", "SpringBoot"))
                .build();

        MvcResult postRes = mockMvc.perform(post("/api/posts")
                        .header("Authorization", "Bearer " + aliceToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(newPost)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.caption").value("Just shipped DevConnect v2!"))
                .andReturn();
        long postId = objectMapper.readTree(postRes.getResponse().getContentAsString()).get("id").asLong();

        // Bob tries to edit Alice's post -> 403 Forbidden
        PostRequestDTO hijack = PostRequestDTO.builder().caption("Hacked").build();
        mockMvc.perform(put("/api/posts/" + postId)
                        .header("Authorization", "Bearer " + bobToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(hijack)))
                .andExpect(status().isForbidden());

        // Alice edits her post -> 200 & edited=true
        mockMvc.perform(put("/api/posts/" + postId)
                        .header("Authorization", "Bearer " + aliceToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(PostRequestDTO.builder().caption("Updated post!").build())))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.edited").value(true))
                .andExpect(jsonPath("$.caption").value("Updated post!"));

        // 4. Bob likes and unlikes Alice's post
        mockMvc.perform(post("/api/posts/" + postId + "/like")
                        .header("Authorization", "Bearer " + bobToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.liked").value(true))
                .andExpect(jsonPath("$.likesCount").value(1));

        // 5. Bob comments on Alice's post
        MvcResult commentRes = mockMvc.perform(post("/api/posts/" + postId + "/comments")
                        .header("Authorization", "Bearer " + bobToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(new CommentRequestDTO("Awesome launch!"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content").value("Awesome launch!"))
                .andReturn();
        long commentId = objectMapper.readTree(commentRes.getResponse().getContentAsString()).get("id").asLong();

        // 6. Connections flow: Alice -> Bob
        MvcResult connRes = mockMvc.perform(post("/api/connections/request/" + bobId)
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("PENDING"))
                .andReturn();
        long connId = objectMapper.readTree(connRes.getResponse().getContentAsString()).get("id").asLong();

        // Duplicate request -> 409
        mockMvc.perform(post("/api/connections/request/" + bobId)
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isConflict());

        // Self request -> 400
        mockMvc.perform(post("/api/connections/request/" + aliceId)
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isBadRequest());

        // Check statuses
        mockMvc.perform(get("/api/connections/status/" + bobId)
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PENDING_SENT"));

        mockMvc.perform(get("/api/connections/status/" + aliceId)
                        .header("Authorization", "Bearer " + bobToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PENDING_RECEIVED"));

        // Bob accepts
        mockMvc.perform(put("/api/connections/" + connId + "/accept")
                        .header("Authorization", "Bearer " + bobToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ACCEPTED"));

        // Dashboard stats for Alice
        MvcResult dashRes = mockMvc.perform(get("/api/users/dashboard")
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.postsCount").value(1))
                .andExpect(jsonPath("$.connectionsCount").value(1))
                .andExpect(jsonPath("$.likesReceived").value(1))
                .andReturn();
        assertThat(dashRes.getResponse().getContentAsString()).contains("Updated post!");

        // Notifications exist & mark all read
        mockMvc.perform(patch("/api/notifications/read-all")
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/notifications/unread-count")
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.count").value(0));

        // Follow & search
        mockMvc.perform(post("/api/users/" + bobId + "/follow")
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/users/search").param("keyword", "Bob")
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].fullName").value("Bob Engineer"));

        // Cleanup assertions: remove connection, unlike, delete comment, delete post
        mockMvc.perform(delete("/api/connections/" + connId)
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk());

        mockMvc.perform(delete("/api/comments/" + commentId)
                        .header("Authorization", "Bearer " + bobToken))
                .andExpect(status().isOk());

        mockMvc.perform(post("/api/posts/" + postId + "/like")
                        .header("Authorization", "Bearer " + bobToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.liked").value(false))
                .andExpect(jsonPath("$.likesCount").value(0));

        mockMvc.perform(delete("/api/posts/" + postId)
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk());
    }

    @Test
    void fullChatMessagingPersistenceAndAuthorizationFlow() throws Exception {
        JsonNode aliceAuth = registerUser("Chat Alice", "chatalice@devconnect.test", "secret123");
        JsonNode bobAuth = registerUser("Chat Bob", "chatbob@devconnect.test", "secret456");
        JsonNode eveAuth = registerUser("Chat Eve", "chateve@devconnect.test", "secret789");

        String aliceToken = aliceAuth.get("accessToken").asText();
        String bobToken = bobAuth.get("accessToken").asText();
        String eveToken = eveAuth.get("accessToken").asText();
        long bobId = bobAuth.get("user").get("id").asLong();

        // Alice creates/gets conversation with Bob
        MvcResult convRes = mockMvc.perform(post("/api/messages/conversations/" + bobId)
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.participant.email").value("chatbob@devconnect.test"))
                .andReturn();
        long convId = objectMapper.readTree(convRes.getResponse().getContentAsString()).get("id").asLong();

        // Alice sends a message to Bob
        SendMessageRequestDTO msgReq = SendMessageRequestDTO.builder()
                .conversationId(convId)
                .content("Hey Bob, loved your Spring Boot post!")
                .build();

        MvcResult msgRes = mockMvc.perform(post("/api/messages")
                        .header("Authorization", "Bearer " + aliceToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(msgReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.content").value("Hey Bob, loved your Spring Boot post!"))
                .andExpect(jsonPath("$.isRead").value(false))
                .andReturn();
        long msgId = objectMapper.readTree(msgRes.getResponse().getContentAsString()).get("id").asLong();

        // Eve cannot read Alice-Bob conversation -> 403 Forbidden
        mockMvc.perform(get("/api/messages/conversations/" + convId)
                        .header("Authorization", "Bearer " + eveToken))
                .andExpect(status().isForbidden());

        // Bob sees 1 unread message before opening
        mockMvc.perform(get("/api/messages/unread-count")
                        .header("Authorization", "Bearer " + bobToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.count").value(1));

        // Bob lists conversations and sees preview
        mockMvc.perform(get("/api/messages/conversations")
                        .header("Authorization", "Bearer " + bobToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].lastMessage").value("Hey Bob, loved your Spring Boot post!"))
                .andExpect(jsonPath("$[0].unreadCount").value(1));

        // Bob opens conversation -> marks message as read & returns history
        mockMvc.perform(get("/api/messages/conversations/" + convId)
                        .header("Authorization", "Bearer " + bobToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].content").value("Hey Bob, loved your Spring Boot post!"));

        // Bob now has 0 unread messages
        mockMvc.perform(get("/api/messages/unread-count")
                        .header("Authorization", "Bearer " + bobToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.count").value(0));

        // Bob cannot delete Alice's message -> 403 Forbidden
        mockMvc.perform(delete("/api/messages/" + msgId)
                        .header("Authorization", "Bearer " + bobToken))
                .andExpect(status().isForbidden());

        // Bob replies
        SendMessageRequestDTO replyReq = SendMessageRequestDTO.builder()
                .conversationId(convId)
                .content("Thanks Alice! Happy to collaborate.")
                .build();
        mockMvc.perform(post("/api/messages")
                        .header("Authorization", "Bearer " + bobToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(replyReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.content").value("Thanks Alice! Happy to collaborate."));

        // Alice deletes her own message & verifies persistence
        mockMvc.perform(delete("/api/messages/" + msgId)
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/messages/conversations/" + convId)
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));

        // Alice deletes conversation
        mockMvc.perform(delete("/api/messages/conversations/" + convId)
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk());
    }

    @Test
    void projectsShowcasePublicStatsJourneyAndSkillMatchingFlow() throws Exception {
        JsonNode aliceAuth = registerUser("Proj Alice", "projalice@devconnect.test", "secret123");
        JsonNode bobAuth = registerUser("Proj Bob", "projbob@devconnect.test", "secret456");

        String aliceToken = aliceAuth.get("accessToken").asText();
        String bobToken = bobAuth.get("accessToken").asText();

        // Alice publishes a project
        ProjectRequestDTO proj = ProjectRequestDTO.builder()
                .title("DevConnect Cloud")
                .description("Full-stack developer networking platform")
                .techStack(List.of("Java", "Spring Boot", "React", "MySQL"))
                .githubUrl("https://github.com/surazzzj/Dev-connect")
                .build();

        MvcResult createRes = mockMvc.perform(post("/api/projects")
                        .header("Authorization", "Bearer " + aliceToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(proj)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.title").value("DevConnect Cloud"))
                .andReturn();
        long projectId = objectMapper.readTree(createRes.getResponse().getContentAsString()).get("id").asLong();

        // Bob cannot delete Alice's project -> 403
        mockMvc.perform(delete("/api/projects/" + projectId)
                        .header("Authorization", "Bearer " + bobToken))
                .andExpect(status().isForbidden());

        // Bob likes Alice's project
        mockMvc.perform(post("/api/projects/" + projectId + "/like")
                        .header("Authorization", "Bearer " + bobToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.liked").value(true))
                .andExpect(jsonPath("$.likesCount").value(1));

        // Public endpoints accessible without auth
        mockMvc.perform(get("/api/public/stats"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.projectsCount").value(1))
                .andExpect(jsonPath("$.developersCount").value(2))
                .andExpect(jsonPath("$.monthlyGrowth.length()").value(6));

        mockMvc.perform(get("/api/public/projects/trending"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("DevConnect Cloud"));

        mockMvc.perform(get("/api/public/activity"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray());

        // Skill-based suggestions return matchScore > 0 for overlapping skills
        mockMvc.perform(get("/api/users/suggestions")
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].matchScore").value(100));

        // Developer journey returns 84-day heatmap & unlocked achievement
        mockMvc.perform(get("/api/users/journey")
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.projectsCount").value(1))
                .andExpect(jsonPath("$.heatmap.length()").value(84))
                .andExpect(jsonPath("$.achievements.length()").value(4));

        // Alice deletes her project
        mockMvc.perform(delete("/api/projects/" + projectId)
                        .header("Authorization", "Bearer " + aliceToken))
                .andExpect(status().isOk());
    }
}
