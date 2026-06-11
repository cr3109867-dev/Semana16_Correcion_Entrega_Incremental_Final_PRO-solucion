function exportarVisitantesExcel(visitantes) {
    const hoja = XLSX.utils.json_to_sheet(visitantes);
    const libro = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(libro, hoja, 'Visitantes');
    XLSX.writeFile(libro, 'visitantes.xlsx');
}