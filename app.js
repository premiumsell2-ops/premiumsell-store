// Auto-add new products from products.json into Products tab
  if (data.action === "sync_products" && Array.isArray(data.products)) {
    var prodSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Products");
    if (prodSheet) {
      var lastRow = prodSheet.getLastRow();
      var existingMap = {};
      if (lastRow > 1) {
        var existingValues = prodSheet.getRange(2, 1, lastRow - 1, 3).getValues();
        for (var i = 0; i < existingValues.length; i++) {
          var key = String(existingValues[i][0]).trim() + "__" + String(existingValues[i][2]).trim().toLowerCase();
          existingMap[key] = true;
        }
      }

      data.products.forEach(function (item) {
        var itemKey = String(item.id || "").trim() + "__" + String(item.variant || "Standard Plan").trim().toLowerCase();
        if (!existingMap[itemKey]) {
          prodSheet.appendRow([
            item.id,
            item.name,
            item.variant || "Standard Plan",
            Number(item.mrp) || 0,
            Number(item.price) || 0,
            item.inStock !== false
          ]);
          var newRowIdx = prodSheet.getLastRow();
          prodSheet.getRange(newRowIdx, 6).insertCheckboxes();
          existingMap[itemKey] = true;
        }
      });
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  }
