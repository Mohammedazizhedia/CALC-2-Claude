package com.mohammed.calculator;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(BilingualSpeechRecognitionPlugin.class);
        registerPlugin(CalcTextToSpeechPlugin.class);
        registerPlugin(CalcHapticsPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
