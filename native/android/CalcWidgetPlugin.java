package com.mohammed.calculator;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.SharedPreferences;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "CalcWidget")
public class CalcWidgetPlugin extends Plugin {
    static final String PREFS_NAME = "calc_widget_prefs";
    static final String KEY_EXPR = "last_expr";
    static final String KEY_RESULT = "last_result";

    @PluginMethod
    public void updateLastResult(PluginCall call) {
        String expression = call.getString("expression", "");
        String result = call.getString("result", "");
        Context context = getContext();
        if (context == null) {
            call.reject("Context unavailable");
            return;
        }
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit()
            .putString(KEY_EXPR, expression)
            .putString(KEY_RESULT, result)
            .apply();

        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, CalcWidgetProvider.class));
        if (ids != null && ids.length > 0) {
            CalcWidgetProvider.updateAllWidgets(context, manager, ids);
        }

        JSObject out = new JSObject();
        out.put("updated", ids != null ? ids.length : 0);
        call.resolve(out);
    }
}
