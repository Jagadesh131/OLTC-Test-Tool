package com.oltc.simulation;

import com.oltc.model.TestStatus;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Random;

@Component
public class MockDMDriver {
    private final Random random = new Random();

    public void changeTap(TestStatus status, int direction) {
        // status.setTapChangeInProgress(1) is handled in the controller
        status.setPhase("BUSY");
        status.setStatusMessage("DM Drive: Initializing Motor Movement...");
        
        try {
            // Simulate delay bits toggling
            status.setTapChangeDelay1(0);
            Thread.sleep(1000); 
            status.setTapChangeDelay1(1);
            status.setTapChangeDelay2(0);
            Thread.sleep(1000);
            status.setTapChangeDelay2(1);
            
            // Increment readings
            status.setMotorCurrent(12.5 + random.nextDouble() * 3);
            status.setMaSignal1(random.nextInt(2));
            status.setMaSignal2(random.nextInt(2));
            status.setTpSignal1(random.nextInt(2));
            status.setTpSignal2(random.nextInt(2));
            
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        
        status.setCurrentTap(status.getCurrentTap() + direction);
        double voltageShift = direction * 4.8 + (random.nextDouble() * 0.4);
        status.setCurrentVoltage(status.getCurrentVoltage() + voltageShift);
        
        status.setMotorCurrent(0.0);
        status.setTimestamp(LocalDateTime.now());
        status.setPhase("READY");
    }

    public double getReadings() {
        return 10.0 + random.nextDouble() * 2;
    }
}
