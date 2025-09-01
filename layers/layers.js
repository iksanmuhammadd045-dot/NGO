var wms_layers = [];


        var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_LN_kab_1 = new ol.format.GeoJSON();
var features_LN_kab_1 = format_LN_kab_1.readFeatures(json_LN_kab_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LN_kab_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LN_kab_1.addFeatures(features_LN_kab_1);
var lyr_LN_kab_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LN_kab_1, 
                style: style_LN_kab_1,
                popuplayertitle: 'LN_kab',
                interactive: true,
                title: '<img src="styles/legend/LN_kab_1.png" /> LN_kab'
            });
var format_NGO_2 = new ol.format.GeoJSON();
var features_NGO_2 = format_NGO_2.readFeatures(json_NGO_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NGO_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NGO_2.addFeatures(features_NGO_2);
var lyr_NGO_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NGO_2, 
                style: style_NGO_2,
                popuplayertitle: 'NGO',
                interactive: true,
    title: 'NGO<br />\
    <img src="styles/legend/NGO_2_0.png" /> ARM Indonesia<br />\
    <img src="styles/legend/NGO_2_1.png" /> Beehive Drones<br />\
    <img src="styles/legend/NGO_2_2.png" /> Bulan Sabit Merah Indonesia (BSMI) DIY<br />\
    <img src="styles/legend/NGO_2_3.png" /> DMC Dompet Dhuafa Yogyakarta<br />\
    <img src="styles/legend/NGO_2_4.png" /> Greentera MAPINDO<br />\
    <img src="styles/legend/NGO_2_5.png" /> Human Initiative Cabang Yogyakarta<br />\
    <img src="styles/legend/NGO_2_6.png" /> Lembaga Penanggulangan Bencana dan Perubahan Iklim Nahdlatul Ulama (LPBNI NU)<br />\
    <img src="styles/legend/NGO_2_7.png" /> MDMC DIY<br />\
    <img src="styles/legend/NGO_2_8.png" /> Perempuan, Anak, Lingkungan, Usaha Mikro dan Agribisnis (PALUMA)<br />\
    <img src="styles/legend/NGO_2_9.png" /> Perkumpulan Lingkar<br />\
    <img src="styles/legend/NGO_2_10.png" /> PMI DIY<br />\
    <img src="styles/legend/NGO_2_11.png" /> Pujiono Centre (Pucen)<br />\
    <img src="styles/legend/NGO_2_12.png" /> Pusat Studi Bencana (PSBA) UGM<br />\
    <img src="styles/legend/NGO_2_13.png" /> Pusat Studi Manajemen Bencana (PSMB) UPN Veteran Yogyakarta<br />\
    <img src="styles/legend/NGO_2_14.png" /> Relawan Indonesia (RELINDO)<br />\
    <img src="styles/legend/NGO_2_15.png" /> Rumah Zakat<br />\
    <img src="styles/legend/NGO_2_16.png" /> Sasana Inklusi & Gerakan Advokasi Difabel (Sigab)<br />\
    <img src="styles/legend/NGO_2_17.png" /> United Nations World Food Programme (UN-WFP)<br />\
    <img src="styles/legend/NGO_2_18.png" /> YAKKUM Emergency Unit (YEU)<br />\
    <img src="styles/legend/NGO_2_19.png" /> Yayasan KARINAKAS Keuskupan Agung Semarang<br />\
    <img src="styles/legend/NGO_2_20.png" /> Yayasan Plan International Indonesia(Plan Indonesia)<br />\
    <img src="styles/legend/NGO_2_21.png" /> Yayasan RedR Indonesia<br />\
    <img src="styles/legend/NGO_2_22.png" /> <br />' });

lyr_ESRISatellite_0.setVisible(true);lyr_LN_kab_1.setVisible(true);lyr_NGO_2.setVisible(true);
var layersList = [lyr_ESRISatellite_0,lyr_LN_kab_1,lyr_NGO_2];
lyr_LN_kab_1.set('fieldAliases', {'WA': 'WA', 'WA_1': 'WA_1', 'AGS_B1': 'AGS_B1', });
lyr_NGO_2.set('fieldAliases', {'OID_': 'OID_', 'Name': 'Name', 'Isu': 'Isu', 'MedSos': 'MedSos', 'Alamat': 'Alamat', 'Deskripsi': 'Deskripsi', 'Website': 'Website', });
lyr_LN_kab_1.set('fieldImages', {'WA': 'TextEdit', 'WA_1': 'TextEdit', 'AGS_B1': 'Range', });
lyr_NGO_2.set('fieldImages', {'OID_': 'TextEdit', 'Name': 'TextEdit', 'Isu': 'TextEdit', 'MedSos': 'TextEdit', 'Alamat': 'TextEdit', 'Deskripsi': 'TextEdit', 'Website': 'TextEdit', });
lyr_LN_kab_1.set('fieldLabels', {'WA': 'hidden field', 'WA_1': 'hidden field', 'AGS_B1': 'hidden field', });
lyr_NGO_2.set('fieldLabels', {'OID_': 'hidden field', 'Name': 'header label - always visible', 'Isu': 'no label', 'MedSos': 'hidden field', 'Alamat': 'header label - always visible', 'Deskripsi': 'header label - always visible', 'Website': 'header label - always visible', });
lyr_NGO_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});