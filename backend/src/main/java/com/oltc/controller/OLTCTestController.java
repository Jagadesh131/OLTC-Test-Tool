package com.oltc.controller;

import com.oltc.model.TestConfig;
import com.oltc.model.TestStatus;
import com.oltc.service.StorageService;
import com.oltc.simulation.MockDMDriver;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@RestController
@RequestMapping("/api/oltc")
@CrossOrigin(origins = "*")
public class OLTCTestController {

    @Autowired
    private StorageService storageService;

    @Autowired
    private MockDMDriver mockDMDriver;

    private TestStatus currentStatus = new TestStatus();

    @PostMapping("/login")
    public String login(@RequestBody java.util.Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");
        if ("admin".equals(username) && "admin123".equals(password)) {
            return "Login Successful";
        }
        return "Invalid username or password";
    }

    @PostMapping("/config")
    public String saveConfig(@RequestBody TestConfig config) throws IOException {
        storageService.saveConfig(config);
        currentStatus.setPhase("READY");
        currentStatus.setCurrentTap(9); // Default from user request
        currentStatus.setCurrentVoltage(config.getNominalVoltage());
        currentStatus.setStatusMessage("System Ready - Configuration Loaded");
        currentStatus.setOperationsCurrent(0);
        currentStatus.setCyclesCurrent(0);
        return "Configuration Saved";
    }

    @GetMapping("/status")
    public TestStatus getStatus() throws IOException {
        return currentStatus;
    }

    @PostMapping("/tap/raise")
    public TestStatus tapRaise() throws IOException {
        if (currentStatus.getCurrentTap() >= 17) {
            currentStatus.setAlertMessage("Upper Limit Reached");
            return currentStatus;
        }
        
        simulateTapChange(1);
        return currentStatus;
    }

    @PostMapping("/tap/lower")
    public TestStatus tapLower() throws IOException {
        if (currentStatus.getCurrentTap() <= 1) {
            currentStatus.setAlertMessage("Lower Limit Reached");
            return currentStatus;
        }
        
        simulateTapChange(-1);
        return currentStatus;
    }

    @PostMapping("/tap/goto")
    public TestStatus tapGoTo(@RequestParam int targetTap) throws IOException {
        if (targetTap < 1 || targetTap > 17) {
            currentStatus.setAlertMessage("Invalid target tap. Must be 1-17.");
            return currentStatus;
        }
        
        int diff = targetTap - currentStatus.getCurrentTap();
        simulateTapChange(diff);
        return currentStatus;
    }

    private void simulateTapChange(int diff) throws IOException {
        int target = currentStatus.getCurrentTap() + diff;
        currentStatus.setDirective(currentStatus.getCurrentTap() + " -> " + target);
        currentStatus.setTapChangeInProgress(1);
        
        mockDMDriver.changeTap(currentStatus, diff);
        
        currentStatus.setOperationsCurrent(currentStatus.getOperationsCurrent() + Math.abs(diff));
        currentStatus.setStatusMessage("Tap changed to position " + currentStatus.getCurrentTap());
        currentStatus.setTimestamp(LocalDateTime.now());
        currentStatus.setTapChangeInProgress(0);
        
        storageService.saveStatus(currentStatus);
    }

    @PostMapping("/voltage/set")
    public TestStatus setVoltage(@RequestParam double voltage, @RequestParam String alert) {
        currentStatus.setCurrentVoltage(voltage);
        currentStatus.setAlertMessage("Run " + alert + " Voltage");
        return currentStatus;
    }

    @PostConstruct
    public void init() {
        try {
            currentStatus = storageService.loadStatus();
            if (currentStatus.getPhase() == null) {
                currentStatus.setPhase("READY");
                currentStatus.setCurrentTap(9);
            }
        } catch (Exception e) {
            currentStatus = new TestStatus();
            currentStatus.setPhase("READY");
            currentStatus.setCurrentTap(9);
            currentStatus.setStatusMessage("System Reset: Error loading previous state.");
        }
    }

    private final ExecutorService executor = Executors.newSingleThreadExecutor();

    @PostMapping("/start-auto-test")
    public String startAutoTest() {
        if ("BUSY".equals(currentStatus.getPhase())) return "Sequence already running";
        
        currentStatus.setMode("AUTO");
        currentStatus.setStatusMessage("Automatic Test Initialized");
        
        executor.submit(() -> {
            try {
                for (int c = currentStatus.getCyclesCurrent(); c < currentStatus.getCyclesTotal(); c++) {
                    currentStatus.setCyclesCurrent(c + 1);
                    for (int i = currentStatus.getCurrentTap(); i <= 17; i++) {
                        if (checkStop()) break;
                        simulateTapChange(1);
                        Thread.sleep(2000);
                    }
                    for (int i = currentStatus.getCurrentTap(); i >= 1; i--) {
                        if (checkStop()) break;
                        simulateTapChange(-1);
                        Thread.sleep(2000);
                    }
                    if (checkStop()) break;
                }
                
                if (!"TRIPPED".equals(currentStatus.getPhase()) && !"MANUAL".equals(currentStatus.getMode())) {
                    currentStatus.setPhase("COMPLETED");
                    currentStatus.setStatusMessage("Automatic Test Sequence Completed");
                }
            } catch (Exception e) {
                currentStatus.setPhase("ERROR");
                currentStatus.setAlertMessage("Auto sequence failed: " + e.getMessage());
            }
        });
        return "Auto sequence started";
    }

    private boolean checkStop() {
        return "TRIPPED".equals(currentStatus.getPhase()) || "MANUAL".equals(currentStatus.getMode());
    }

    @PostMapping("/emergency-stop")
    public TestStatus emergencyStop() {
        currentStatus.setPhase("TRIPPED");
        currentStatus.setAlertMessage("Emergency Stop Activated");
        currentStatus.setStatusMessage("SYSTEM EMERGENCY TRIP");
        return currentStatus;
    }

    @PostMapping("/mode/manual")
    public TestStatus setManualMode() {
        currentStatus.setMode("MANUAL");
        currentStatus.setStatusMessage("Manual Control Active");
        return currentStatus;
    }
}
