//Подсчёт чётных и нечётных

// Вход:
const nums = [1, 2, 3, 4, 5, 6];

const countEvenOdd = (nums) => {
  let even = 0
  let odd = 0
  nums.forEach(el => {
    if(el % 2 === 1) {
      even++
    }else{
      odd++
    }
  });
  return { even: even, odd: odd }
}

// Вызов:
const result = countEvenOdd(nums);

// Ожидаемый результат:
const expected = { even: 3, odd: 3 };










//Поиск минимума и максимума

// Вход:
const nums = [10, -3, 7, 0];

const minMax = (nums) => {
  if(nums.length === 0) {
    return { min: null, max: null }
  }else{
    return { min: Math.min(...nums), max: Math.max(...nums) }
  }
}

// Вызов:
const result = minMax(nums);

// Ожидаемый результат:
const expected = { min: -3, max: 10 };



//Частотный словарь слов

// Вход:
const words = ['кот', 'пёс', 'кот', 'кот', 'пёс'];

const wordFreq = (words) => {
  return words.reduce((obj, value) => {
    if(!obj[value]) {
      obj[value] = 1
    }else{
      obj[value] = obj[value] + 1
    }
    return obj
  }, {})
}

// Вызов:
const result = wordFreq(words);

console.log(result)

// Ожидаемый результат:
const expected = { 'кот': 3, 'пёс': 2 };









//Фильтр по диапазону

// Вход:
const nums = [5, 1, 9, 3, 7];
const min = 3;
const max = 7;

const filterRange = (nums, min, max) => {
  let result = []
  nums.forEach((el) => {
    if(el >= min && el <= max) {
      result.push(el)
    }
  })
  return result
}

// Вызов:
const result = filterRange(nums, min, max);

// Ожидаемый результат:
const expected = [5, 3, 7];



//Глубокая сумма по ключу у массива объектов

// Вход:
const items = [
  { price: 100 },
  { cost: 50 },
  { price: 70 },
  { price: 'NaN' }
];
const key = 'price';

const sumByKey = (items, key) => {
  let sum = 0
  for(let objKey of items) {
    if(typeof objKey[key] === "number") {
      sum += objKey[key] 
    }
  }
  return sum
}


// Вызов:
const result = sumByKey(items, key);

// Ожидаемый результат:
const expected = 170;




//Реверс без встроенного reverse

// Вход:
const arr = [1, 2, 3, 4];
const manualReverse = (arr) => {
  let reverseArr = []
   for(let i = arr.length - 1; i >= 0; i--) {
     reverseArr.push(arr[i])
   }
  return reverseArr
}

// Вызов:
const result = manualReverse(arr);

// Ожидаемый результат:
const expected = [4, 3, 2, 1];



///Поиск объекта по нескольким критериям

// Вход:
const items = [
  { name: 'A', type: 'tool', active: true },
  { name: 'B', type: 'tool', active: false },
  { name: 'C', type: 'part', active: true }
];
const criteria = { type: 'tool', active: true };

const findByCriteria = (items, criteria) => {
  let flag = true
  for(let item of items) {
    for(let key in criteria) {
      if(criteria[key] !== item[key]) {
        flag = false
        break;
      }
    }
      if(flag) {
        return item
      }
  }

}

// Вызов:
const result = findByCriteria(items, criteria);

console.log(result)

// Ожидаемый результат:
const expected = { name: 'A', type: 'tool', active: true };





//Группировка по полю

// Вход:
const items = [
  { city: 'Moscow', name: 'Иван' },
  { city: 'SPb',    name: 'Оля' },
  { city: 'Moscow', name: 'Анна' }
];
const key = 'city';

const groupBy = (items, key) => {
  return items.reduce((obj, item) => {
    
    if(!obj[item[key]]) {
      obj[item[key]] = []
    }
    
    obj[item[key]].push({...item})
    
    return obj
  }, {})
}

// Вызов:
const result = groupBy(items, key);

// Ожидаемый результат:
const expected = {
  Moscow: [{ city: 'Moscow', name: 'Иван' }, { city: 'Moscow', name: 'Анна' }],
  SPb:    [{ city: 'SPb',    name: 'Оля' }]
};





//Проверка палиндрома для массива символов

// Вход:
const chars = ['т', 'о', 'п', 'о', 'т'];

const isPalindrome = (chars) => {
  let charsReverse = [...chars].reverse()
  let flag = true
  chars.forEach((el, index) => {
    if(chars[index] !== charsReverse[index]) {
      flag = false
    }
  })
  return flag
}

// Вызов:
const result = isPalindrome(chars);

// Ожидаемый результат:
const expected = true;





//Плоский массив из массива объектов с массивами

// Вход:
const obj = { a: 0, b: '', c: null, d: 'ok', e: undefined, f: false };

const compactObject = (obj) => {
  let result = {}
  for(let item in obj) {
    if(obj[item] !== null && obj[item] !== undefined && obj[item] !== "") {
      result[item] = obj[item]
    }
  }
  return result
}

// Вызов:
const result = compactObject(obj);

// Ожидаемый результат:
const expected = { a: 0, d: 'ok', f: false };






//Пересечение массивов

// Вход:
const arr1 = [1, 2, 3, 4];
const arr2 = [3, 4, 4, 5, 6];

const intersection = (arr1, arr2) => {
  const set = new Set()
  arr1.forEach((el) => {
    if(arr2.includes(el)){
      set.add(el)
    }
  })
  return [...set]
}

// Вызов:
const result = intersection(arr1, arr2);

// Ожидаемый результат:
const expected = [3, 4];






//Частотность букв в строках массива

// Вход:
const strings = ['Hello', 'World'];

const letterFrequency = (strings) => {
  const string = strings.join("").toLowerCase()
  let obj = {}
  for(let item of string) {
    if(!obj[item]) {
      obj[item] = 1
    }else{
      obj[item] += 1
    }
  }

  return obj
}

// Вызов:
const result = letterFrequency(strings);

// Ожидаемый результат:
const expected = { h: 1, e: 1, l: 3, o: 2, w: 1, r: 1, d: 1 };





//Сумма значений по совпадению ключей двух объектов

// Вход:
const obj1 = { a: 2, b: 3, c: 4 };
const obj2 = { b: 5, c: 1, d: 7 };

const sumMatchingKeys = (obj1, obj2) => {
  const obj = [{...obj1}, {...obj2}]
  return obj.reduce((obj, el) => {
    for(let key in el) {
     if(!obj[key]) {
       obj[key] = el[key]
     }else{
       obj[key] += el[key]
     } 
    }
    return obj
  }, {})
}

// Вызов:
const result = sumMatchingKeys(obj1, obj2);

// Ожидаемый результат:
const expected = { a: 2, b: 8, c: 5, d: 7 };







///Удаление всех вхождений элемента

// Вход:
const arr = [1, 2, 3, 2, 4, 2];
const value = 2;

const removeAll = (arr, value) => {
  return arr.filter((el) => el != value)
}

// Вызов:
const result = removeAll(arr, value);

// Ожидаемый результат:
const expected = [1, 3, 4];







//Разбивка массива на подмассивы фиксированной длины

// Вход:
const arr = [1, 2, 3, 4, 5];
const size = 2;

const chunkArray = (arr, size) => {
 let result = []

  for(let i = 0; i < arr.length; i += size){
    result.push(arr.slice(i, i + size))
  }
  return result
}

// Вызов:
const result = chunkArray(arr, size);

// Ожидаемый результат:
const expected = [[1, 2], [3, 4], [5]];








//Поменять ключи и значения местами

// Вход:
const obj = { a: 'x', b: 'y', c: 'z' };

const invertObject = (obj) => {
  let invertObject = {}
  for(let key in obj) {
    invertObject[obj[key]] = key
  }
  return invertObject
}

// Вызов:
const result = invertObject(obj);

// Ожидаемый результат:
const expected = { x: 'a', y: 'b', z: 'c' };






//Создать объект индексов элементов


// Вход:
const arr = ['a', 'b', 'a', 'c', 'b', 'a'];

const indexPositions = (arr) => {  
  return arr.reduce((obj, el, index) => {
    if(!obj[el]) {
      obj[el] = []
    }
    obj[el].push(index)

    return obj
  }, {})
}

// Вызов:
const result = indexPositions(arr);

// Ожидаемый результат:
const expected = { a: [0, 2, 5], b: [1, 4], c: [3] };