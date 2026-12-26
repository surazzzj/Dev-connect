package com.devconnect.backend.controller;

import com.devconnect.backend.dto.ConversationDTO;
import com.devconnect.backend.dto.MessageDTO;
import com.devconnect.backend.dto.SendMessageRequestDTO;
import com.devconnect.backend.service.MessageService;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final MessageService messageService;

    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @GetMapping("/conversations")
    public List<ConversationDTO> getMyConversations() {
        return messageService.getMyConversations();
    }

    @PostMapping("/conversations/{userId}")
    public ConversationDTO getOrCreateConversation(@PathVariable Long userId) {
        return messageService.getOrCreateConversation(userId);
    }

    @GetMapping("/conversations/{conversationId}")
    public List<MessageDTO> getConversationMessages(@PathVariable Long conversationId) {
        return messageService.getConversationMessages(conversationId);
    }

    @PostMapping
    public ResponseEntity<MessageDTO> sendMessage(@RequestBody SendMessageRequestDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(messageService.sendMessage(request));
    }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Map<String, String> uploadAttachment(@RequestParam("file") MultipartFile file) {
        return messageService.uploadAttachment(file);
    }

    @PatchMapping("/conversations/{conversationId}/read")
    public ResponseEntity<Map<String, Object>> markConversationRead(@PathVariable Long conversationId) {
        messageService.markConversationRead(conversationId);
        return ResponseEntity.ok(Map.of("success", true));
    }

    @GetMapping("/unread-count")
    public Map<String, Long> getUnreadCount() {
        return Map.of("count", messageService.getUnreadCount());
    }

    @DeleteMapping("/{messageId}")
    public ResponseEntity<Map<String, Object>> deleteMessage(@PathVariable Long messageId) {
        messageService.deleteMessage(messageId);
        return ResponseEntity.ok(Map.of("success", true, "message", "Message deleted"));
    }

    @DeleteMapping("/conversations/{conversationId}")
    public ResponseEntity<Map<String, Object>> deleteConversation(@PathVariable Long conversationId) {
        messageService.deleteConversation(conversationId);
        return ResponseEntity.ok(Map.of("success", true, "message", "Conversation deleted"));
    }
}
