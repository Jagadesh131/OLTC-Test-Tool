package com.oltc.model;

import java.util.Map;

public class TestConfig {
    private String testType;
    private double hVLimit;
    private double lVLimit;
    private double nominalVoltage;
    private int totalTaps;
    private Map<String, Object> settings;

    public String getTestType() { return testType; }
    public void setTestType(String testType) { this.testType = testType; }

    public double getHVLimit() { return hVLimit; }
    public void setHVLimit(double hVLimit) { this.hVLimit = hVLimit; }

    public double getLVLimit() { return lVLimit; }
    public void setLVLimit(double lVLimit) { this.lVLimit = lVLimit; }

    public double getNominalVoltage() { return nominalVoltage; }
    public void setNominalVoltage(double nominalVoltage) { this.nominalVoltage = nominalVoltage; }

    public int getTotalTaps() { return totalTaps; }
    public void setTotalTaps(int totalTaps) { this.totalTaps = totalTaps; }

    public Map<String, Object> getSettings() { return settings; }
    public void setSettings(Map<String, Object> settings) { this.settings = settings; }
}
