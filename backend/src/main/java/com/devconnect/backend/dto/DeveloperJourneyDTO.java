package com.devconnect.backend.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeveloperJourneyDTO {

    private int currentStreak;
    private int activeDays;
    private long totalContributions;
    private long projectsCount;
    private long postsCount;
    private long commentsCount;
    private long connectionsCount;
    private List<DailyActivity> heatmap;
    private List<Achievement> achievements;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class DailyActivity {
        private String date;
        private int count;
    }

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Achievement {
        private String id;
        private String title;
        private String description;
        private boolean unlocked;
    }

}
