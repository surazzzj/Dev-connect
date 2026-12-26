package com.devconnect.backend.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PublicStatsDTO {

    private long developersCount;
    private long projectsCount;
    private long postsCount;
    private long messagesCount;
    private long likesCount;
    private long connectionsCount;
    private List<MonthlyMetric> monthlyGrowth;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class MonthlyMetric {
        private String month;
        private long developers;
        private long posts;
        private long projects;
    }

}
