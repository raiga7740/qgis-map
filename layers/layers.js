var wms_layers = [];


        var lyr_GoogleEarthSatelit_0 = new ol.layer.Tile({
            'title': 'Google Earth Satelit',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_gadm36_IDN_3_1 = new ol.format.GeoJSON();
var features_gadm36_IDN_3_1 = format_gadm36_IDN_3_1.readFeatures(json_gadm36_IDN_3_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gadm36_IDN_3_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gadm36_IDN_3_1.addFeatures(features_gadm36_IDN_3_1);
var lyr_gadm36_IDN_3_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gadm36_IDN_3_1, 
                style: style_gadm36_IDN_3_1,
                popuplayertitle: 'gadm36_IDN_3',
                interactive: true,
    title: 'gadm36_IDN_3<br />\
    <img src="styles/legend/gadm36_IDN_3_1_0.png" /> Jakarta Barat<br />\
    <img src="styles/legend/gadm36_IDN_3_1_1.png" /> Jakarta Pusat<br />\
    <img src="styles/legend/gadm36_IDN_3_1_2.png" /> Jakarta Selatan<br />\
    <img src="styles/legend/gadm36_IDN_3_1_3.png" /> Jakarta Timur<br />\
    <img src="styles/legend/gadm36_IDN_3_1_4.png" /> Jakarta Utara<br />\
    <img src="styles/legend/gadm36_IDN_3_1_5.png" /> Kepulauan Seribu<br />\
    <img src="styles/legend/gadm36_IDN_3_1_6.png" /> <br />' });

lyr_GoogleEarthSatelit_0.setVisible(true);lyr_gadm36_IDN_3_1.setVisible(true);
var layersList = [lyr_GoogleEarthSatelit_0,lyr_gadm36_IDN_3_1];
lyr_gadm36_IDN_3_1.set('fieldAliases', {'GID_0': 'GID_0', 'NAME_0': 'NAME_0', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'NL_NAME_1': 'NL_NAME_1', 'GID_2': 'GID_2', 'NAME_2': 'NAME_2', 'NL_NAME_2': 'NL_NAME_2', 'GID_3': 'GID_3', 'NAME_3': 'NAME_3', 'VARNAME_3': 'VARNAME_3', 'NL_NAME_3': 'NL_NAME_3', 'TYPE_3': 'TYPE_3', 'ENGTYPE_3': 'ENGTYPE_3', 'CC_3': 'CC_3', 'HASC_3': 'HASC_3', });
lyr_gadm36_IDN_3_1.set('fieldImages', {'GID_0': 'TextEdit', 'NAME_0': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'GID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'NL_NAME_2': 'TextEdit', 'GID_3': 'TextEdit', 'NAME_3': 'TextEdit', 'VARNAME_3': 'TextEdit', 'NL_NAME_3': 'TextEdit', 'TYPE_3': 'TextEdit', 'ENGTYPE_3': 'TextEdit', 'CC_3': 'TextEdit', 'HASC_3': 'TextEdit', });
lyr_gadm36_IDN_3_1.set('fieldLabels', {'GID_0': 'no label', 'NAME_0': 'no label', 'GID_1': 'no label', 'NAME_1': 'no label', 'NL_NAME_1': 'no label', 'GID_2': 'no label', 'NAME_2': 'no label', 'NL_NAME_2': 'no label', 'GID_3': 'no label', 'NAME_3': 'no label', 'VARNAME_3': 'no label', 'NL_NAME_3': 'no label', 'TYPE_3': 'no label', 'ENGTYPE_3': 'no label', 'CC_3': 'no label', 'HASC_3': 'no label', });
lyr_gadm36_IDN_3_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});