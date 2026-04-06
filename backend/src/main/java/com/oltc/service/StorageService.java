package com.oltc.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule; // Added
import com.oltc.model.TestConfig;
import com.oltc.model.TestStatus;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;

@Service
public class StorageService {
    private final ObjectMapper mapper = new ObjectMapper();
    private final String CONFIG_FILE = "testConfig.json";
    private final String STATE_FILE = "testState.json";

    public StorageService() {
        mapper.registerModule(new JavaTimeModule()); // Register JSR310 module
    }

    public void saveConfig(TestConfig config) throws IOException {
        mapper.writeValue(new File(CONFIG_FILE), config);
    }

    public TestConfig loadConfig() throws IOException {
        File file = new File(CONFIG_FILE);
        if (!file.exists()) return new TestConfig();
        return mapper.readValue(file, TestConfig.class);
    }

    public void saveStatus(TestStatus status) throws IOException {
        mapper.writeValue(new File(STATE_FILE), status);
    }

    public TestStatus loadStatus() throws IOException {
        File file = new File(STATE_FILE);
        if (!file.exists()) return new TestStatus();
        return mapper.readValue(file, TestStatus.class);
    }
}
