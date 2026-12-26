package com.devconnect.backend.util;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

public final class StringListUtils {

    private StringListUtils() {}

    public static List<String> toList(String csv) {
        if (csv == null || csv.isBlank()) {
            return Collections.emptyList();
        }
        return Arrays.stream(csv.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .distinct()
                .collect(Collectors.toList());
    }

    public static String toCsv(List<String> list) {
        if (list == null || list.isEmpty()) {
            return null;
        }
        String joined = list.stream()
                .filter(s -> s != null && !s.isBlank())
                .map(String::trim)
                .distinct()
                .collect(Collectors.joining(","));
        return joined.isEmpty() ? null : joined;
    }

    public static String slugifyUsername(String raw) {
        if (raw == null || raw.isBlank()) {
            return "dev";
        }
        String cleaned = raw.toLowerCase()
                .replaceAll("[^a-z0-9_]+", "")
                .replaceAll("_+", "_");
        return cleaned.isEmpty() ? "dev" : cleaned;
    }
}
