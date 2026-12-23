var wms_layers = [];

var lyr_Ortoimagen_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://www.ign.es/wms-inspire/pnoa-ma",
                              attributions: ' ',
                              params: {
                                "LAYERS": "OI.OrthoimageCoverage",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Ortoimagen',
                            popuplayertitle: 'Ortoimagen',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Ortoimagen_0, 0]);
var format_E_PlanoOrdenacion_1 = new ol.format.GeoJSON();
var features_E_PlanoOrdenacion_1 = format_E_PlanoOrdenacion_1.readFeatures(json_E_PlanoOrdenacion_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_E_PlanoOrdenacion_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_E_PlanoOrdenacion_1.addFeatures(features_E_PlanoOrdenacion_1);
var lyr_E_PlanoOrdenacion_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_E_PlanoOrdenacion_1, 
                style: style_E_PlanoOrdenacion_1,
                popuplayertitle: 'E_PlanoOrdenacion',
                interactive: true,
    title: 'E_PlanoOrdenacion<br />\
    <img src="styles/legend/E_PlanoOrdenacion_1_0.png" /> 001<br />\
    <img src="styles/legend/E_PlanoOrdenacion_1_1.png" /> 002<br />\
    <img src="styles/legend/E_PlanoOrdenacion_1_2.png" /> 003<br />' });
var format_mouteiras_clara_2 = new ol.format.GeoJSON();
var features_mouteiras_clara_2 = format_mouteiras_clara_2.readFeatures(json_mouteiras_clara_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mouteiras_clara_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mouteiras_clara_2.addFeatures(features_mouteiras_clara_2);
var lyr_mouteiras_clara_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mouteiras_clara_2, 
                style: style_mouteiras_clara_2,
                popuplayertitle: 'mouteiras_clara',
                interactive: true,
                title: '<img src="styles/legend/mouteiras_clara_2.png" /> mouteiras_clara'
            });
var format_mouteiras_corta_3 = new ol.format.GeoJSON();
var features_mouteiras_corta_3 = format_mouteiras_corta_3.readFeatures(json_mouteiras_corta_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mouteiras_corta_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mouteiras_corta_3.addFeatures(features_mouteiras_corta_3);
var lyr_mouteiras_corta_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mouteiras_corta_3, 
                style: style_mouteiras_corta_3,
                popuplayertitle: 'mouteiras_corta',
                interactive: true,
                title: '<img src="styles/legend/mouteiras_corta_3.png" /> mouteiras_corta'
            });
var format_mouteiras_eliminacion_4 = new ol.format.GeoJSON();
var features_mouteiras_eliminacion_4 = format_mouteiras_eliminacion_4.readFeatures(json_mouteiras_eliminacion_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mouteiras_eliminacion_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mouteiras_eliminacion_4.addFeatures(features_mouteiras_eliminacion_4);
var lyr_mouteiras_eliminacion_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mouteiras_eliminacion_4, 
                style: style_mouteiras_eliminacion_4,
                popuplayertitle: 'mouteiras_eliminacion',
                interactive: true,
                title: '<img src="styles/legend/mouteiras_eliminacion_4.png" /> mouteiras_eliminacion'
            });
var format_mouteiras_plantacion_pinaster_5 = new ol.format.GeoJSON();
var features_mouteiras_plantacion_pinaster_5 = format_mouteiras_plantacion_pinaster_5.readFeatures(json_mouteiras_plantacion_pinaster_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mouteiras_plantacion_pinaster_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mouteiras_plantacion_pinaster_5.addFeatures(features_mouteiras_plantacion_pinaster_5);
var lyr_mouteiras_plantacion_pinaster_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mouteiras_plantacion_pinaster_5, 
                style: style_mouteiras_plantacion_pinaster_5,
                popuplayertitle: 'mouteiras_plantacion_pinaster',
                interactive: true,
                title: '<img src="styles/legend/mouteiras_plantacion_pinaster_5.png" /> mouteiras_plantacion_pinaster'
            });
var format_mouteiras_plantacion_frondosas_6 = new ol.format.GeoJSON();
var features_mouteiras_plantacion_frondosas_6 = format_mouteiras_plantacion_frondosas_6.readFeatures(json_mouteiras_plantacion_frondosas_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mouteiras_plantacion_frondosas_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mouteiras_plantacion_frondosas_6.addFeatures(features_mouteiras_plantacion_frondosas_6);
var lyr_mouteiras_plantacion_frondosas_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mouteiras_plantacion_frondosas_6, 
                style: style_mouteiras_plantacion_frondosas_6,
                popuplayertitle: 'mouteiras_plantacion_frondosas',
                interactive: true,
                title: '<img src="styles/legend/mouteiras_plantacion_frondosas_6.png" /> mouteiras_plantacion_frondosas'
            });
var format_mouteiras_poda_7 = new ol.format.GeoJSON();
var features_mouteiras_poda_7 = format_mouteiras_poda_7.readFeatures(json_mouteiras_poda_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mouteiras_poda_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mouteiras_poda_7.addFeatures(features_mouteiras_poda_7);
var lyr_mouteiras_poda_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mouteiras_poda_7, 
                style: style_mouteiras_poda_7,
                popuplayertitle: 'mouteiras_poda',
                interactive: true,
                title: '<img src="styles/legend/mouteiras_poda_7.png" /> mouteiras_poda'
            });
var group_actucions_importantes = new ol.layer.Group({
                                layers: [lyr_mouteiras_clara_2,lyr_mouteiras_corta_3,lyr_mouteiras_eliminacion_4,lyr_mouteiras_plantacion_pinaster_5,lyr_mouteiras_plantacion_frondosas_6,lyr_mouteiras_poda_7,],
                                fold: 'open',
                                title: 'actucions_importantes'});

lyr_Ortoimagen_0.setVisible(true);lyr_E_PlanoOrdenacion_1.setVisible(true);lyr_mouteiras_clara_2.setVisible(true);lyr_mouteiras_corta_3.setVisible(true);lyr_mouteiras_eliminacion_4.setVisible(true);lyr_mouteiras_plantacion_pinaster_5.setVisible(true);lyr_mouteiras_plantacion_frondosas_6.setVisible(true);lyr_mouteiras_poda_7.setVisible(true);
var layersList = [lyr_Ortoimagen_0,lyr_E_PlanoOrdenacion_1,group_actucions_importantes];
lyr_E_PlanoOrdenacion_1.set('fieldAliases', {'IDMONTE': 'IDMONTE', 'Cuartel': 'Cuartel', 'ObxPpal': 'ObxPpal', 'ObxSec': 'ObxSec', 'MetOrd': 'MetOrd', 'UO': 'UO', 'MS': 'MS', 'SP_PPAL': 'SP_PPAL', 'SP_GANDO': 'SP_GANDO', 'PR_A': 'PR_A', 'REFCAT': 'REFCAT', 'Superficie': 'Superficie', 'Canton': 'Canton', 'Mouteira': 'Mouteira', 'CRENat': 'CRENat', 'RES1_NIF': 'RES1_NIF', 'RES1_NOME': 'RES1_NOME', 'RES1_APEL1': 'RES1_APEL1', 'RES1_APEL2': 'RES1_APEL2', 'RES1_EMAIL': 'RES1_EMAIL', 'RES2_NIF': 'RES2_NIF', 'RES2_NOME': 'RES2_NOME', 'RES2_APEL1': 'RES2_APEL1', 'RES2_APEL2': 'RES2_APEL2', 'RES2_EMAIL': 'RES2_EMAIL', });
lyr_mouteiras_clara_2.set('fieldAliases', {'TipoAct': 'TipoAct', 'Descrición': 'Descrición', 'Ano inicio': 'Ano inicio', 'Ano fin': 'Ano fin', });
lyr_mouteiras_corta_3.set('fieldAliases', {'TipoAct': 'TipoAct', 'Descrición': 'Descrición', 'Ano inicio': 'Ano inicio', 'Ano fin': 'Ano fin', });
lyr_mouteiras_eliminacion_4.set('fieldAliases', {'TipoAct': 'TipoAct', 'Descrición': 'Descrición', 'Ano inicio': 'Ano inicio', 'Ano fin': 'Ano fin', });
lyr_mouteiras_plantacion_pinaster_5.set('fieldAliases', {'TipoAct': 'TipoAct', 'Descrición': 'Descrición', 'Ano inicio': 'Ano inicio', 'Ano fin': 'Ano fin', });
lyr_mouteiras_plantacion_frondosas_6.set('fieldAliases', {'TipoAct': 'TipoAct', 'Descrición': 'Descrición', 'Ano inicio': 'Ano inicio', 'Ano fin': 'Ano fin', });
lyr_mouteiras_poda_7.set('fieldAliases', {'TipoAct': 'TipoAct', 'Descrición': 'Descrición', 'Ano inicio': 'Ano inicio', 'Ano fin': 'Ano fin', });
lyr_E_PlanoOrdenacion_1.set('fieldImages', {'IDMONTE': 'TextEdit', 'Cuartel': 'TextEdit', 'ObxPpal': 'TextEdit', 'ObxSec': 'TextEdit', 'MetOrd': 'TextEdit', 'UO': 'TextEdit', 'MS': 'TextEdit', 'SP_PPAL': 'TextEdit', 'SP_GANDO': 'TextEdit', 'PR_A': 'TextEdit', 'REFCAT': 'TextEdit', 'Superficie': 'TextEdit', 'Canton': 'TextEdit', 'Mouteira': 'TextEdit', 'CRENat': 'TextEdit', 'RES1_NIF': 'TextEdit', 'RES1_NOME': 'TextEdit', 'RES1_APEL1': 'TextEdit', 'RES1_APEL2': 'TextEdit', 'RES1_EMAIL': 'TextEdit', 'RES2_NIF': 'TextEdit', 'RES2_NOME': 'TextEdit', 'RES2_APEL1': 'TextEdit', 'RES2_APEL2': 'TextEdit', 'RES2_EMAIL': 'TextEdit', });
lyr_mouteiras_clara_2.set('fieldImages', {'TipoAct': 'TextEdit', 'Descrición': 'TextEdit', 'Ano inicio': 'TextEdit', 'Ano fin': 'TextEdit', });
lyr_mouteiras_corta_3.set('fieldImages', {'TipoAct': 'TextEdit', 'Descrición': 'TextEdit', 'Ano inicio': 'TextEdit', 'Ano fin': 'TextEdit', });
lyr_mouteiras_eliminacion_4.set('fieldImages', {'TipoAct': 'TextEdit', 'Descrición': 'TextEdit', 'Ano inicio': 'TextEdit', 'Ano fin': 'TextEdit', });
lyr_mouteiras_plantacion_pinaster_5.set('fieldImages', {'TipoAct': 'TextEdit', 'Descrición': 'TextEdit', 'Ano inicio': 'TextEdit', 'Ano fin': 'TextEdit', });
lyr_mouteiras_plantacion_frondosas_6.set('fieldImages', {'TipoAct': 'TextEdit', 'Descrición': 'TextEdit', 'Ano inicio': 'TextEdit', 'Ano fin': 'TextEdit', });
lyr_mouteiras_poda_7.set('fieldImages', {'TipoAct': 'TextEdit', 'Descrición': 'TextEdit', 'Ano inicio': 'TextEdit', 'Ano fin': 'TextEdit', });
lyr_E_PlanoOrdenacion_1.set('fieldLabels', {'IDMONTE': 'no label', 'Cuartel': 'no label', 'ObxPpal': 'no label', 'ObxSec': 'no label', 'MetOrd': 'no label', 'UO': 'no label', 'MS': 'no label', 'SP_PPAL': 'no label', 'SP_GANDO': 'no label', 'PR_A': 'no label', 'REFCAT': 'no label', 'Superficie': 'no label', 'Canton': 'no label', 'Mouteira': 'no label', 'CRENat': 'no label', 'RES1_NIF': 'no label', 'RES1_NOME': 'no label', 'RES1_APEL1': 'no label', 'RES1_APEL2': 'no label', 'RES1_EMAIL': 'no label', 'RES2_NIF': 'no label', 'RES2_NOME': 'no label', 'RES2_APEL1': 'no label', 'RES2_APEL2': 'no label', 'RES2_EMAIL': 'no label', });
lyr_mouteiras_clara_2.set('fieldLabels', {'TipoAct': 'hidden field', 'Descrición': 'header label - always visible', 'Ano inicio': 'header label - always visible', 'Ano fin': 'header label - always visible', });
lyr_mouteiras_corta_3.set('fieldLabels', {'TipoAct': 'hidden field', 'Descrición': 'header label - always visible', 'Ano inicio': 'header label - always visible', 'Ano fin': 'header label - always visible', });
lyr_mouteiras_eliminacion_4.set('fieldLabels', {'TipoAct': 'hidden field', 'Descrición': 'header label - always visible', 'Ano inicio': 'header label - always visible', 'Ano fin': 'header label - always visible', });
lyr_mouteiras_plantacion_pinaster_5.set('fieldLabels', {'TipoAct': 'hidden field', 'Descrición': 'header label - always visible', 'Ano inicio': 'header label - always visible', 'Ano fin': 'header label - always visible', });
lyr_mouteiras_plantacion_frondosas_6.set('fieldLabels', {'TipoAct': 'hidden field', 'Descrición': 'header label - always visible', 'Ano inicio': 'header label - always visible', 'Ano fin': 'header label - always visible', });
lyr_mouteiras_poda_7.set('fieldLabels', {'TipoAct': 'header label - always visible', 'Descrición': 'hidden field', 'Ano inicio': 'header label - always visible', 'Ano fin': 'header label - visible with data', });
lyr_mouteiras_poda_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});