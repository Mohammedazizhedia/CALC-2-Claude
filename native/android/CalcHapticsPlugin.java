package com.mohammed.calculator;

import android.view.HapticFeedbackConstants;
import android.view.View;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "CalcHaptics")
public class CalcHapticsPlugin extends Plugin {
    @PluginMethod
    public void impact(PluginCall call) {
        String style = call.getString("style", "tap");
        int feedback;
        if ("success".equals(style)) feedback = HapticFeedbackConstants.CONFIRM;
        else if ("error".equals(style)) feedback = HapticFeedbackConstants.REJECT;
        else if ("long".equals(style)) feedback = HapticFeedbackConstants.LONG_PRESS;
        else if ("action".equals(style)) feedback = HapticFeedbackConstants.CONTEXT_CLICK;
        else feedback = HapticFeedbackConstants.KEYBOARD_TAP;
        View webView = getBridge().getWebView();
        if (webView == null) {
            call.reject("Haptic feedback view is unavailable");
            return;
        }
        // Android applies the user's system-level haptic preference automatically.
        boolean performed = webView.performHapticFeedback(feedback);
        if (performed) call.resolve();
        else call.reject("Android did not perform haptic feedback; check device haptic settings and hardware");
    }
}
