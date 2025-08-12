const sorting = require("../../app");

describe("Books names test suit", () => {
  //Сортировка книг в алфавитном порядке
  it("Books names should be sorted in ascending order", () => {
    const input = [
      "Гарри Поттер",
      "Властелин Колец",
      "Волшебник изумрудного города",
    ];

    const expected = [
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ];

    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });

  //Названия с разным регистром
  it("Should handle equal names", () => {
    const input = ["Гарри Поттер", "гарри поттер", "Гарри Поттер"];

    const output = sorting.sortByName(input);
    
    expect(output.sort()).toEqual(input.sort());
  });

  //Пустой массив
  it("Should handle empty array", () => {
    const input = [];
    const expected = [];
    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });

  //Массив с одной книгой
  it("Should handle single element array", () => {
    const input = ["Властелин Колец"];
    const expected = ["Властелин Колец"];
    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });  
});
