package com.mohammed.calculator;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.widget.RemoteViews;

public class CalcWidgetProvider extends AppWidgetProvider {
    private static PendingIntent modeIntent(Context context, String mode, int requestCode) {
        Intent intent = new Intent(context, MainActivity.class);
        intent.putExtra("calc_mode", mode);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK
            | Intent.FLAG_ACTIVITY_SINGLE_TOP
            | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        return PendingIntent.getActivity(
            context,
            requestCode,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
    }

    static void updateAllWidgets(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        SharedPreferences prefs = context.getSharedPreferences(CalcWidgetPlugin.PREFS_NAME, Context.MODE_PRIVATE);
        String expr = prefs.getString(CalcWidgetPlugin.KEY_EXPR, "");
        String result = prefs.getString(CalcWidgetPlugin.KEY_RESULT, "");

        String displayExpr = (expr == null || expr.isEmpty()) ? "CALC · Quick Launch" : expr + " =";
        String displayResult = (result == null || result.isEmpty()) ? "0" : result;

        for (int widgetId : appWidgetIds) {
            RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.calc_widget);
            views.setTextViewText(R.id.widget_last_expr, displayExpr);
            views.setTextViewText(R.id.widget_last_result, displayResult);

            views.setOnClickPendingIntent(R.id.widget_display_area, modeIntent(context, "std", 900));
            views.setOnClickPendingIntent(R.id.widget_btn_std, modeIntent(context, "std", 901));
            views.setOnClickPendingIntent(R.id.widget_btn_sci, modeIntent(context, "sci", 902));
            views.setOnClickPendingIntent(R.id.widget_btn_graph, modeIntent(context, "graph", 903));
            views.setOnClickPendingIntent(R.id.widget_btn_tools, modeIntent(context, "tools", 904));
            appWidgetManager.updateAppWidget(widgetId, views);
        }
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        updateAllWidgets(context, appWidgetManager, appWidgetIds);
    }
}
