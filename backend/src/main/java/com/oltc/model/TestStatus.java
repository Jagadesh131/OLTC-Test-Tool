package com.oltc.model;

import java.time.LocalDateTime;

public class TestStatus {
    // Current Core State
    private int currentTap = 9;
    private double currentVoltage = 230.0;
    private double motorCurrent = 0.0;
    private String mode = "MANUAL"; // AUTO, MANUAL
    private String phase = "READY";
    private String alertMessage = "";
    private String statusMessage = "System Initialized";
    private LocalDateTime timestamp = LocalDateTime.now();

    // Telemetry Fields (from user request)
    private String serialNumber = "1";
    private int maSignal1 = 0;
    private int maSignal2 = 0;
    private int tpSignal1 = 0;
    private int tpSignal2 = 0;
    private String directive = "9 -> 0";
    private String oltcVariant = "1-9b-17";
    private int cyclesCurrent = 0;
    private int cyclesTotal = 3;
    private int operationsCurrent = 0;
    private int operationsTotal = 96;
    private String testingCycleType = "Short";

    // Status Indicators (Left/Middle Column)
    private int tapChangeInProgress = 0;
    private int tapChangeDelay1 = 1;
    private int tapChangeDelay2 = 1;
    private int local1 = 1;
    private int remote1 = 1;
    private int local2 = 1;
    private int remote2 = 1;

    // Health Status (Right Column)
    private int powerSupply415VHealthy = 1;
    private int interlockingCircuitHealthy = 1;
    private int proximitySwitchHealthy = 1;
    private int tapChangerHealth = 1;
    private int handCrackSwitch = 1;
    private int oldTan = 1;
    private int evenTan = 1;
    private int oldTanIndication = 1;
    private int powerSupply415VState = 1;

    // Getters and Setters
    public int getCurrentTap() { return currentTap; }
    public void setCurrentTap(int currentTap) { this.currentTap = currentTap; }

    public double getCurrentVoltage() { return currentVoltage; }
    public void setCurrentVoltage(double currentVoltage) { this.currentVoltage = currentVoltage; }

    public double getMotorCurrent() { return motorCurrent; }
    public void setMotorCurrent(double motorCurrent) { this.motorCurrent = motorCurrent; }

    public String getMode() { return mode; }
    public void setMode(String mode) { this.mode = mode; }

    public String getPhase() { return phase; }
    public void setPhase(String phase) { this.phase = phase; }

    public String getAlertMessage() { return alertMessage; }
    public void setAlertMessage(String alertMessage) { this.alertMessage = alertMessage; }

    public String getStatusMessage() { return statusMessage; }
    public void setStatusMessage(String statusMessage) { this.statusMessage = statusMessage; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }

    public String getSerialNumber() { return serialNumber; }
    public void setSerialNumber(String serialNumber) { this.serialNumber = serialNumber; }

    public int getMaSignal1() { return maSignal1; }
    public void setMaSignal1(int maSignal1) { this.maSignal1 = maSignal1; }

    public int getMaSignal2() { return maSignal2; }
    public void setMaSignal2(int maSignal2) { this.maSignal2 = maSignal2; }

    public int getTpSignal1() { return tpSignal1; }
    public void setTpSignal1(int tpSignal1) { this.tpSignal1 = tpSignal1; }

    public int getTpSignal2() { return tpSignal2; }
    public void setTpSignal2(int tpSignal2) { this.tpSignal2 = tpSignal2; }

    public String getDirective() { return directive; }
    public void setDirective(String directive) { this.directive = directive; }

    public String getOltcVariant() { return oltcVariant; }
    public void setOltcVariant(String oltcVariant) { this.oltcVariant = oltcVariant; }

    public int getCyclesCurrent() { return cyclesCurrent; }
    public void setCyclesCurrent(int cyclesCurrent) { this.cyclesCurrent = cyclesCurrent; }

    public int getCyclesTotal() { return cyclesTotal; }
    public void setCyclesTotal(int cyclesTotal) { this.cyclesTotal = cyclesTotal; }

    public int getOperationsCurrent() { return operationsCurrent; }
    public void setOperationsCurrent(int operationsCurrent) { this.operationsCurrent = operationsCurrent; }

    public int getOperationsTotal() { return operationsTotal; }
    public void setOperationsTotal(int operationsTotal) { this.operationsTotal = operationsTotal; }

    public String getTestingCycleType() { return testingCycleType; }
    public void setTestingCycleType(String testingCycleType) { this.testingCycleType = testingCycleType; }

    public int getTapChangeInProgress() { return tapChangeInProgress; }
    public void setTapChangeInProgress(int tapChangeInProgress) { this.tapChangeInProgress = tapChangeInProgress; }

    public int getTapChangeDelay1() { return tapChangeDelay1; }
    public void setTapChangeDelay1(int tapChangeDelay1) { this.tapChangeDelay1 = tapChangeDelay1; }

    public int getTapChangeDelay2() { return tapChangeDelay2; }
    public void setTapChangeDelay2(int tapChangeDelay2) { this.tapChangeDelay2 = tapChangeDelay2; }

    public int getLocal1() { return local1; }
    public void setLocal1(int local1) { this.local1 = local1; }

    public int getRemote1() { return remote1; }
    public void setRemote1(int remote1) { this.remote1 = remote1; }

    public int getLocal2() { return local2; }
    public void setLocal2(int local2) { this.local2 = local2; }

    public int getRemote2() { return remote2; }
    public void setRemote2(int remote2) { this.remote2 = remote2; }

    public int getPowerSupply415VHealthy() { return powerSupply415VHealthy; }
    public void setPowerSupply415VHealthy(int powerSupply415VHealthy) { this.powerSupply415VHealthy = powerSupply415VHealthy; }

    public int getInterlockingCircuitHealthy() { return interlockingCircuitHealthy; }
    public void setInterlockingCircuitHealthy(int interlockingCircuitHealthy) { this.interlockingCircuitHealthy = interlockingCircuitHealthy; }

    public int getProximitySwitchHealthy() { return proximitySwitchHealthy; }
    public void setProximitySwitchHealthy(int proximitySwitchHealthy) { this.proximitySwitchHealthy = proximitySwitchHealthy; }

    public int getTapChangerHealth() { return tapChangerHealth; }
    public void setTapChangerHealth(int tapChangerHealth) { this.tapChangerHealth = tapChangerHealth; }

    public int getHandCrackSwitch() { return handCrackSwitch; }
    public void setHandCrackSwitch(int handCrackSwitch) { this.handCrackSwitch = handCrackSwitch; }

    public int getOldTan() { return oldTan; }
    public void setOldTan(int oldTan) { this.oldTan = oldTan; }

    public int getEvenTan() { return evenTan; }
    public void setEvenTan(int evenTan) { this.evenTan = evenTan; }

    public int getOldTanIndication() { return oldTanIndication; }
    public void setOldTanIndication(int oldTanIndication) { this.oldTanIndication = oldTanIndication; }

    public int getPowerSupply415VState() { return powerSupply415VState; }
    public void setPowerSupply415VState(int powerSupply415VState) { this.powerSupply415VState = powerSupply415VState; }
}
