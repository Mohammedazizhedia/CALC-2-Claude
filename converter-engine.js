(function(root){
  'use strict';
  var categories=[
    ['الطول|Length',[['متر|Meter',1],['كيلومتر|Kilometer',1000],['سنتيمتر|Centimeter',.01],['ملليمتر|Millimeter',.001],['ميل|Mile',1609.344],['ياردة|Yard',.9144],['قدم|Foot',.3048],['بوصة|Inch',.0254]]],
    ['الوزن|Weight',[['كيلوجرام|Kilogram',1],['جرام|Gram',.001],['ملليجرام|Milligram',1e-6],['طن|Ton',1000],['رطل|Pound',.45359237],['أوقية|Ounce',.028349523125]]],
    ['الحرارة|Temperature',[['مئوية °C|Celsius °C',1,0],['فهرنهايت °F|Fahrenheit °F',5/9,-160/9],['كلفن K|Kelvin K',1,-273.15]]],
    ['السرعة|Speed',[['متر/ثانية|m/s',1],['كم/ساعة|km/h',1/3.6],['ميل/ساعة|mph',.44704],['عقدة|Knot',.514444]]],
    ['المساحة|Area',[['متر²|m²',1],['كيلومتر²|km²',1e6],['هكتار|Hectare',1e4],['فدان مصري|Feddan (Egypt)',4200.833],['إيكر|Acre',4046.8564224],['قدم²|ft²',.09290304]]],
    ['الحجم|Volume',[['لتر|Liter',1],['مللتر|Milliliter',.001],['متر³|m³',1000],['جالون أمريكي|US Gallon',3.785411784],['كوب أمريكي|US Cup',.2365882365]]],
    ['الوقت|Time',[['ثانية|Second',1],['دقيقة|Minute',60],['ساعة|Hour',3600],['يوم|Day',86400],['أسبوع|Week',604800]]],
    ['البيانات|Data',[['بت|Bit',.125],['بايت|Byte',1],['كيلوبايت|KB',1024],['ميجابايت|MB',1048576],['جيجابايت|GB',1073741824],['تيرابايت|TB',1099511627776]]]
  ];
  function number(value){
    if(value==null||String(value).trim()==='')throw new TypeError('A numeric value is required');
    var s=String(value).trim()
      .replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)})
      .replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)})
      .replace(/٬/g,'').replace(/٫/g,'.').replace(/,/g,'');
    var n=Number(s);
    if(!Number.isFinite(n))throw new TypeError('Value must be a finite number');
    return n;
  }
  function convert(value,categoryIndex,fromIndex,toIndex){
    var x=number(value),cat=categories[categoryIndex];
    if(!cat)throw new RangeError('Unknown converter category');
    var units=cat[1],from=units[fromIndex],to=units[toIndex];
    if(!from||!to)throw new RangeError('Unknown converter unit');
    var base=x*from[1]+(from[2]||0);
    var result=(base-(to[2]||0))/to[1];
    if(!Number.isFinite(result))throw new RangeError('Converted value is outside the supported range');
    return result===0?0:result;
  }
  function format(value){
    if(!Number.isFinite(value))return '';
    if(value===0)return '0';
    var a=Math.abs(value);
    return (a>=1e12||a<1e-6)?value.toExponential(5):String(parseFloat(value.toPrecision(10)));
  }
  var api={categories:categories,number:number,convert:convert,format:format};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.CalcConverter=api;
})(typeof window!=='undefined'?window:globalThis);
