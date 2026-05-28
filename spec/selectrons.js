describe("Electrons around the cores", function(){
    //Test 1
    it("sollte 0 zurueckgeben, wenn das Array leer ist", function() {
        expect(calculateElectrons([])).toEqual(0);
    });

    //Test 2: Gerade Zahlen (2, 4, 6) haben keinen Kern
    it("sollte 0 zurueckgeben, wenn nur gerade Zahlen gewuerfelt werden", function() {
        expect(calculateElectrons([2, 4, 6])).toEqual(0);
    });

    //Test 3: Wuerfel 1 hat einen Kern, aber 0 Elektronen
    it("sollte 0 zurueckgeben, wenn der Wuerfel 1 ist", function() {
        expect(calculateElectrons([1])).toEqual(0);
    });

    //Test 4: Wuerfel 3 hat einen Kern und 2 Elektronen
    it("sollte 2 zurueckgeben, wenn der Wuerfel 3 ist", function() {
        expect(calculateElectrons([3])).toEqual(2);
    });

    //Test 5: Wuerfel 5 hat einen Kern und 4 Elektronen
    it("sollte 4 zurueckgeben, wenn der Wuerfel 5 ist", function() {
        expect(calculateElectrons([5])).toEqual(4);
    });

    //Test 6: Einfache Kombination
    it("sollte 6 zurueckgeben, wenn das Array [1, 2, 3, 4, 5] ist", function() {
        expect(calculateElectrons([1, 2, 3, 4, 5])).toEqual(6);
    });

    //Test 7: Komplexe Kombination
    it("sollte 2 zurueckgeben, wenn das Array [6, 6, 4, 4, 1, 3] ist", function() {
        expect(calculateElectrons([6, 6, 4, 4, 1, 3])).toEqual(2);
    });

    //Test 8: Grosse Kombination
    it("sollte 24 zurueckgeben, wenn das Array [5, 5, 5, 5, 5, 5] ist", function() {
        expect(calculateElectrons([5, 5, 5, 5, 5, 5])).toEqual(24);
    });
});