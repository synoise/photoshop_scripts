#target photoshop

// Funkcja główna
function main() {
    // Wybierz foldery
    var jpgFolder = Folder.selectDialog("Wybierz folder z plikami JPG");
    if (!jpgFolder) return;

    var pngFolder = Folder.selectDialog("Wybierz folder z plikami PNG");
    if (!pngFolder) return;

    var outputFolder = Folder.selectDialog("Wybierz folder docelowy dla wynikowych obrazów");
    if (!outputFolder) return;

    // Pobierz pliki JPG i PNG
    var jpgFiles = jpgFolder.getFiles("*.jpg");
    var pngFiles = pngFolder.getFiles("*.png");

    if (jpgFiles.length === 0 || pngFiles.length === 0) {
        alert("Nie znaleziono odpowiednich plików w jednym z folderów.");
        return;
    }
	
 /* var isLayerShape = function (l) {
    var activeDoc = app.activeDocument;
    var currentVisiblity = l.visible;
	activeDoc.activeLayer = l;
    var s2t =stringIDToTypeID;
    var r = new ActionReference();
	r.putEnumerated(s2t("layer"), s2t("ordinal"), s2t("targetEnum"));
    var d = new ActionDescriptor();
	d.putObject(s2t("object"), s2t("object"), executeActionGet(r));
    var obj = executeAction(s2t("convertJSONdescriptor"), d).getString(s2t("json"));
    l.visible=currentVisiblity;
    return obj.indexOf("pathBounds")!=-1;
}*/

    
 var s2t = function (s) {
            return app.stringIDToTypeID(s);
        };
		
    // Iteracja przez pliki JPG
    for (var i = 0; i < jpgFiles.length; i++) {
        var jpgFile = jpgFiles[i];
        if (jpgFile instanceof File) {
            var pngFile = pngFiles[i % pngFiles.length]; // Powtarzaj PNG, jeśli JPG jest więcej

            // Otwórz JPG
            var jpgDoc = open(jpgFile);

            // Otwórz PNG i skopiuj do JPG
            var pngDoc = open(pngFile);
            pngDoc.selection.selectAll();
            pngDoc.selection.copy();
            pngDoc.close(SaveOptions.DONOTSAVECHANGES);

            // Wklej PNG do JPG
            jpgDoc.paste();

            // Dopasuj warstwę PNG
            var pngLayer = jpgDoc.activeLayer;

            // 1. Skalowanie losowe między 10% a 100%
            var scaleFactor = Math.random() * 85 + 15; // Losowa wartość 10%-100%
            pngLayer.resize(scaleFactor, scaleFactor);

            // 2. Losowa przezroczystość 75%-95%
            var opacity = Math.random() * 20 + 75; // Losowa wartość 75%-95%
            pngLayer.opacity = opacity;

            // 3. Dekoloryzacja (60%-80%)
            var desaturation = Math.random() * 20 + 60; // Losowa wartość 60%-80%
			var idHStrns = charIDToTypeID( "HStr" );
			var desc6 = new ActionDescriptor();
			desc6.putBoolean( charIDToTypeID( 'Clrz' ), false );
			var list1 = new ActionList();
            var desc7 = new ActionDescriptor();
            desc7.putInteger( charIDToTypeID( 'H   ' ), 0 );
            desc7.putInteger( charIDToTypeID( 'Strt' ), -desaturation );
            desc7.putInteger( charIDToTypeID( 'Lght' ), 0 );
			list1.putObject( charIDToTypeID( 'Hst2' ), desc7 );
			desc6.putList( charIDToTypeID( 'Adjs' ), list1 );
            executeAction(idHStrns, desc6, DialogModes.NO);

            // 4. Losowa pozycja X i Y (maksymalnie 70% od środka)
            var docWidth = jpgDoc.width.as("px");
            var docHeight = jpgDoc.height.as("px");
            var layerBounds = pngLayer.bounds;
            var layerWidth = layerBounds[2].as("px") - layerBounds[0].as("px");
            var layerHeight = layerBounds[3].as("px") - layerBounds[1].as("px");

            // Sprawdzanie poprawności wymiarów warstwy
            if (isNaN(layerWidth) || isNaN(layerHeight) || layerWidth <= 0 || layerHeight <= 0) {
                alert("Błąd: Nie można obliczyć wymiarów warstwy PNG. Sprawdź pliki wejściowe.");
                jpgDoc.close(SaveOptions.DONOTSAVECHANGES);
                continue;
            }

            var maxOffsetX = (docWidth * 0.7) / 2;
            var maxOffsetY = (docHeight * 0.7) / 2;

            var posX = docWidth / 2 + (Math.random() * 2 - 1) * maxOffsetX - layerWidth / 2;
            var posY = docHeight / 2 + (Math.random() * 2 - 1) * maxOffsetY - layerHeight / 2;

            posX = Math.max(0, Math.min(posX, docWidth - layerWidth));
            posY = Math.max(0, Math.min(posY, docHeight - layerHeight));

            pngLayer.translate(posX - layerBounds[0].as("px"), posY - layerBounds[1].as("px"));

            // Spłaszcz obraz i przygotuj nazwę pliku
            jpgDoc.flatten();
			//NazwaCzołgu_i_  - zmienić i ustawić nazwę
            var index = i + 1;
            var fileName = "St_Louis_i_" + (index) + "_X" + Math.round(posX) + "+Y" + Math.round(posY) + "_W" + Math.round(layerWidth) + "+H" + Math.round(layerHeight) + ".jpg";

            // Zapisz wynik
            var saveOptions = new JPEGSaveOptions();
            saveOptions.quality = 12;

            var outputFile = new File(outputFolder + "/" + fileName);
            jpgDoc.saveAs(outputFile, saveOptions, true, Extension.LOWERCASE);
            jpgDoc.close(SaveOptions.DONOTSAVECHANGES);
        }
    }

    alert("Zakończono przetwarzanie plików!");
}

// Uruchom funkcję główną
main();
