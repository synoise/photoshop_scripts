#target photoshop

var docWidth = 1920;
var docHeight = 1080;
// var skalaMin = 51;
// var skalaMax = 50;
var treeNumberMin = 200;
var treeNumberMax = 30;

// Funkcja do otwierania obrazka
function openImage(filePath) {
    var fileRef = new File(filePath);
    app.open(fileRef);
    return app.activeDocument;
}

// Losowe rozmieszczenie i skalowanie obrazka
function placeRandomImage(newDoc, imageDoc, maxWidth, maxHeight) {
    // Upewnij się, że obraz docelowy (nowy dokument) jest aktywny
    app.activeDocument = imageDoc;

    // Zduplikuj warstwę obrazu do nowego dokumentu
    var layer = imageDoc.activeLayer.duplicate(newDoc);

    // Upewnij się, że nowy dokument jest aktywny
    app.activeDocument = newDoc;

    // Ustaw losowe położenie warstwy
    var randomX = Math.random() * maxWidth - 150;
    var randomY = Math.random() * maxHeight - 150;

    // Przesuń warstwę w losowe miejsce
    layer.translate(randomX - layer.bounds[0].as('px'), randomY - layer.bounds[1].as('px'));

    // Losowe skalowanie warstwy od 50% do 100%
    var randomScale = Math.random() * 50 + 50; // Losowy procent w zakresie 50-100
    layer.resize(randomScale, randomScale); // Skalowanie w poziomie i pionie
    layer.rotate(Math.floor(Math.random() * 361));
}

// Funkcja do pobrania wszystkich obrazów z wybranego folderu
function getImagesFromFolder() {
    var folder = Folder.selectDialog("Wybierz folder z obrazami");
    if (folder == null) {
        alert("Nie wybrano folderu.");
        return null;
    }

    var imageFiles = folder.getFiles(function(file) {
        var extension = file.name.split('.').pop().toLowerCase();
        return (extension === 'jpg' || extension === 'jpeg' || extension === 'png' || extension === 'gif');
    });

    if (imageFiles.length === 0) {
        alert("Nie znaleziono plików graficznych w wybranym folderze.");
        return null;
    }

    return imageFiles;
}

// Funkcja do zapisywania dokumentu jako PNG
function saveAsPNG(doc, fileName, folderPath) {
    var file = new File(folderPath + "/" + fileName + ".png");
    var pngOptions = new PNGSaveOptions();
    pngOptions.compression = 9; // Maksymalna kompresja, opcjonalnie
    doc.saveAs(file, pngOptions, true, Extension.LOWERCASE);
}


// Główna funkcja
function main() {
    // Pobierz wszystkie obrazy z folderu
    var images = getImagesFromFolder();
    if (images == null) return;

    // Ustaw folder zapisu
    var saveFolder = Folder.selectDialog("Wybierz folder do zapisu wygenerowanych obrazów");
    if (saveFolder == null) {
        alert("Nie wybrano folderu do zapisu.");
        return;
    }

    // Otwórz wszystkie obrazy
    var openedImages = [];
    for (var i = 0; i < images.length; i++) {
        openedImages.push(openImage(images[i]));
    }

    // Generowanie i zapisywanie 11 obrazków
    for (var j = 1; j <= 11; j++) {
        // Utwórz nowy dokument z przezroczystym tłem

        var newDoc = app.documents.add(docWidth, docHeight, 72, "Random Images " + j, NewDocumentMode.RGB, DocumentFill.TRANSPARENT);

        // Losowa liczba obrazków od 50 do 100
        var randomImageCount = Math.floor(Math.random() * treeNumberMax) + treeNumberMin;

        // Dodaj obrazki do nowego dokumentu
        for (var i = 0; i < randomImageCount; i++) {
            var randomImage = openedImages[Math.floor(Math.random() * openedImages.length)];
            placeRandomImage(newDoc, randomImage, docWidth, docHeight);
        }

        // Zapisz dokument jako PNG
        saveAsPNG(newDoc, "Generated_Image_" + j, saveFolder);

        // Zamknij dokument po zapisaniu, bez zapisywania dalszych zmian
        newDoc.close(SaveOptions.DONOTSAVECHANGES);
    }

    // Zamknij wszystkie otwarte obrazy, bez zapisywania zmian
    for (var i = 0; i < openedImages.length; i++) {
        openedImages[i].close(SaveOptions.DONOTSAVECHANGES);
    }

    alert("Generowanie i zapis 11 obrazków zakończony.");
}

// Wywołanie głównej funkcji
main();
 
