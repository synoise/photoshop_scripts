#target photoshop

function decreaseSaturation() {
    // Wybór pliku JPG za pomocą okna dialogowego
    var file = File.openDialog("Wybierz plik JPG", "*.jpg");
    
    // Sprawdzamy, czy użytkownik wybrał plik
    if (!file) {
        alert("Nie wybrano pliku!");
        return;
    }

    // Sprawdzamy, czy plik istnieje przed jego otwarciem
    if (!file.exists) {
        alert("Plik nie istnieje: " + file.fsName);
        return;
    }

    // Otwórz obrazek
    var doc = open(file);
    
    // Dodajemy warstwę korekcji Hue/Saturation
    //var idAdjustHueSat = stringIDToTypeID( "adjustmentLayer" );
    var desc1 = new ActionDescriptor();
    var idHueSat = stringIDToTypeID( "hueSaturation" );
    //desc1.putClass( idHueSat, idHueSat );
    
	 var idStrt = charIDToTypeID( "Strt" );


        desc1.putInteger( idStrt, 11 );
	
	executeAction(  stringIDToTypeID( "hueSaturation" ), desc1, DialogModes.NO );
    
	

	  var idvibrance = stringIDToTypeID( "hueSaturation" );


        var desc4 = new ActionDescriptor();


        var idStrt = charIDToTypeID( "Strt" );


        desc4.putInteger( idStrt, 11 );


    executeAction( idvibrance, desc4, DialogModes.NO );
	
    // Ustawiamy nasycenie na -50
    var hueSatLayer = doc.activeLayer;
	alert(hueSatLayer)
	alert(executeAction)
	alert(hueSatLayer.adjustmentLayer)
    //hueSatLayer.adjustmentLayer.saturation = -50;  // Zmniejszamy nasycenie o 50%

    // Zapisujemy obrazek (możesz dostosować ścieżkę zapisu)
    var saveOptions = new JPEGSaveOptions();
    saveOptions.quality = 12;
    var outputFile = new File("ścieżka_do_zapisu.jpg");
    doc.saveAs(outputFile, saveOptions, true, Extension.LOWERCASE);
    
    // Zamykamy dokument bez zapisywania
    doc.close(SaveOptions.DONOTSAVECHANGES);
}

// Uruchomienie funkcji
decreaseSaturation();
