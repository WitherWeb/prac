//Функция analyzeBookSales(booksArray)  - сумма всех проданных книг


const books = [
  { title: "1984", category: "dystopia", price: 350 },
  { title: "Brave New World", category: "dystopia", price: 400 },
  { title: "The Great Gatsby", category: "classic", price: 300 },
  { title: "Dune", category: "sci-fi", price: 450 },
  { title: "Fahrenheit 451", category: "dystopia", price: 380 },
  { title: "To Kill a Mockingbird", category: "classic", price: 320 },
  { title: "Foundation", category: "sci-fi", price: 420 },
];

const analyzeBookSales = (booksArray) => {
  return booksArray.reduce((sum, el) => {
    sum += el.price
    return sum
  }, 0)
}

console.log(analyzeBookSales(books))




//Функция analyzeBookSales(booksArray)  - книги по категориям

const books = [
  { title: "1984", category: "dystopia", price: 350 },
  { title: "Brave New World", category: "dystopia", price: 400 },
  { title: "The Great Gatsby", category: "classic", price: 300 },
  { title: "Dune", category: "sci-fi", price: 450 },
  { title: "Fahrenheit 451", category: "dystopia", price: 380 },
  { title: "To Kill a Mockingbird", category: "classic", price: 320 },
  { title: "Foundation", category: "sci-fi", price: 420 },
];

const analyzeBookSales = (booksArray) => {
  let result = []
  const temp = booksArray.reduce((obj, el) => {
    if(!obj[el.category]) {
      obj[el.category] = 1
    }else{
      obj[el.category] += 1
    }
    return obj
  }, {})

  for(let key in temp) {
    result.push({category: key, count: temp[key]})
  }

  return result
};


console.log(analyzeBookSales(books))






//Функция analyzeBookSales(booksArray)  - самая дорогая книга

const books = [
  { title: "1984", category: "dystopia", price: 350 },
  { title: "Brave New World", category: "dystopia", price: 400 },
  { title: "The Great Gatsby", category: "classic", price: 300 },
  { title: "Dune", category: "sci-fi", price: 450 },
  { title: "Fahrenheit 451", category: "dystopia", price: 380 },
  { title: "To Kill a Mockingbird", category: "classic", price: 320 },
  { title: "Foundation", category: "sci-fi", price: 420 },
];

const analyzeBookSales = (booksArray) => {
  const booksSorted = [...booksArray].sort((a, b) => b.price - a.price)
  return {title: booksSorted[0].title, price: booksSorted[0].price}
}

console.log(analyzeBookSales(books))






//Отбор совершеннолетних

// Вход:
const people = [
  { name: 'Анна', age: 17 },
  { name: 'Иван', age: 18 },
  { name: 'Оля', age: 22 }
];

const filterAge = (array) => {
  return array.filter((el) => el.age >= 18)
}

// Выход:
const result = [
  { name: 'Иван', age: 18 },
  { name: 'Оля', age: 22 }
];





//Отбор подмножеств по длине

// Вход:
const arrays = [[1], [2, 3], [4, 5, 6], [], [7, 8]];

const filterArrays = (arrays) => {
  return arrays.filter((el) => el.length >= 2)
}

// Выход:
const result = [[2, 3], [4, 5, 6], [7, 8]];







//Преобразование массива дат в формат дд.мм.гггг

// Вход:
const dates = [
  new Date('2025-03-15'),
  new Date('2025-12-01')
];

const datesFilter = (dates) => {
  return dates.reduce((array, el) => {
    array.push(el.toLocaleDateString())
    return array
  }, [])
}

// Выход:
const result = ['15.03.2025', '01.12.2025'];





//Преобразование вложенных массивов в строки

// Вход:
const arrays = [
  [1, 2],
  [3, 4, 5],
  [7]
];

const arrayToStirng = (arrays) => {
  return arrays.reduce((array, el) => {
    array.push(el.join(","))
    return array
  }, [])
}

// Выход:
const result = ['1,2', '3,4,5', '7'];







//Имена взрослых в верхнем регистре

// Вход:
const people = [
  { name: 'Анна', age: 17 },
  { name: 'Иван', age: 22 },
  { name: 'Оля', age: 30 }
];

const peopleFilter = (array) => {
  return array.reduce((array, el) => {
    if(el.age >= 18) {
      array.push(el.name.toUpperCase())
    }
    return array
  }, [])
}

// Выход:
const result = ['ИВАН', 'ОЛЯ'];







//Группировка и сумма по ключу

// Вход:
const items = [
  { dept: 'it', amount: 100 },
  { dept: 'sales', amount: 40 },
  { dept: 'it', amount: 60 },
  { dept: 'hr', amount: 20 }
];
const groupKey = 'dept';
const valueKey = 'amount';

const groupSumBy = (items, groupKey, valueKey) => {
  return items.reduce((obj, el) => {
    obj[el[groupKey]] = (obj[el[groupKey]] || 0) + el[valueKey]
    return obj
  }, {})
}

// Вызов:
const result = groupSumBy(items, groupKey, valueKey);

// Ожидаемый результат:
const expected = { it: 160, sales: 40, hr: 20 };






//Лучшие студенты

// Вход:
const students = [
  { name: 'Аня', grades: [5, 4, 5] },
  { name: 'Иван', grades: [3, 4, 3] },
  { name: 'Оля', grades: [4, 4, 4] }
];

const studentsAverageGrade = (students) => {
  array = []
  filterStudents = students.filter((el) => {
    let sum = 0
    let count = 0
    el.grades.forEach((el) => {
      sum += el
      count++
    })
    console.log(sum, count)
    if((sum / count) >= 4) {
      return el
    }
  }).forEach((el) => {
    array.push(el.name)
  })

  return array
}

// Выход:
const result = ['Аня', 'Оля'];








//Топ популярных тегов

// Вход:
const posts = [
  { title: 'JS Basics', tags: ['js', 'frontend'] },
  { title: 'React Hooks', tags: ['react', 'js'] },
  { title: 'CSS Grid', tags: ['css', 'frontend'] }
];

const groupTags = (posts) => {
  const arrayTags = new Set()
  const result = {}
  posts.forEach((el) => {
    el.tags.forEach((el) => {
      arrayTags.add(el)
      if(arrayTags.has(el)) {
        result[el] = (result[el] || 0) + 1
      }
    })
  })
  return result
}

// Выход:
const result = { js: 2, frontend: 2, react: 1, css: 1 };








//Отбор лучших фильмов

// Вход:
const movies = [
  { title: 'Фильм A', rating: 7.5, year: 2020 },
  { title: 'Фильм B', rating: 8.3, year: 2022 },
  { title: 'Фильм C', rating: 8.1, year: 2019 }
];

const filterMovies = (movies) => {
  return movies
    .filter((el) => el.rating >= 8)
    .sort((a, b) => b.year - a.year)
    .map((el) => el.title)
}

// Выход:
const result = ['Фильм B', 'Фильм C'];






//Список email админов

const users = [
  { name: 'Анна', email: 'anna@mail.com', role: 'user' },
  { name: 'Иван', email: 'ivan@mail.com', role: 'admin' },
  { name: 'Оля', email: 'olya@mail.com', role: 'admin' }
];

const getEmailAdmins = (users) => {
  return users
    .filter((el) => el.role === 'admin')
    .map(({email}) => email)
}

// Выход:
const result = ['ivan@mail.com', 'olya@mail.com'];






//Ключ как имя пользователя

let users = [
  {id: 'john', name: "John Smith", age: 20},
  {id: 'ann', name: "Ann Smith", age: 24},
  {id: 'pete', name: "Pete Peterson", age: 31},
];

const groupById = (users) => {
  return users.reduce((obj, el) => {
    obj[el.id] = {...el}
    return obj
  }, {})
}

let usersById = groupById(users);

/*
после вызова у нас должно получиться:

usersById = {
  john: {id: 'john', name: "John Smith", age: 20},
  ann: {id: 'ann', name: "Ann Smith", age: 24},
  pete: {id: 'pete', name: "Pete Peterson", age: 31},
}
*/






//Топ-3 активных по цене

// Вход:
const products = [
  { title: 'A', price: 90, active: true },
  { title: 'B', price: 340, active: true },
  { title: 'C', price: 210, active: false },
  { title: 'D', price: 500, active: true },
  { title: 'E', price: 120, active: true }
];

const filterProducts = (products) => {
  return products
    .filter((el) => el.active)
    .sort((a, b) => b.price - a.price)
    .slice(0, 3)
    .map(({title}) => title)
}

// Выход:
const result = ['D', 'B', 'E'];







///Средняя оценка по “длинным” отзывам

// Вход:
const texts = [
  { text: "Отличный продукт, все понравилось", rating: 5 },
  { text: "Норм", rating: 3 },
  { text: "Качество хорошее, но доставка долгая", rating: 4 },
  { text: "Плохо", rating: 2 }
]
const N = 10;

const averageRating = (texts) => {
  let count = 0
  const sum = texts
    .filter((el) => el.text.length >= N)
    .reduce((sum, el) => {
      count++
      sum += el.rating
      return sum
    }, 0)
  
  return Number((sum / count).toFixed(2)) 
}

// Выход:
const result = 4.50







//Маршруты с суммой дистанций

// Вход:
const routes = [
  { id: 'r1', segments: [{ distance: 10 }, { distance: 15 }] },
  { id: 'r2', segments: [{ distance: 5 }] },
  { id: 'r3', segments: [{ distance: 7 }, { distance: 8 }, { distance: 10 }] }
];
const minSegments = 2;

const routeTotals = (routes, minSegments) => {
  return routes
    .filter((el) => el.segments.length >= minSegments)
    .map((el) => {
      let total = 0
      el.segments.forEach((item) => {
        total += item.distance
      })
      return {id: el.id, total: total}
    })
}

// Вызов:
const result = routeTotals(routes, minSegments);

// Ожидаемый результат:
const expected = [
  { id: 'r1', total: 25 },
  { id: 'r3', total: 25 }
];








//Проверка правила для дефицитных товаров

// Вход:
const inventory = [
  { name: 'A', stock: 3,  price: 90 },
  { name: 'B', stock: 10, price: 50 },
  { name: 'C', stock: 2,  price: 90 }
];
const lowStockThreshold = 5;
const minPrice = 100;

const allLowStockAreExpensive = (inventory, lowStockThreshold, minPrice) => {
  return inventory.every((el) => {
    if(el.stock < lowStockThreshold){
      return el.price > minPrice
    }
    return true
  })
}

// Вызов:
const result = allLowStockAreExpensive(inventory, lowStockThreshold, minPrice);

// Ожидаемый результат:
const expected = false;








//Сведение транзакций в баланс по типам

// Вход:
const tx = [
  { type: 'income', amount: 1000 },
  { type: 'expense', amount: 300 },
  { type: 'expense', amount: 200 },
  { type: 'income', amount: 500 }
];
const typeKey = 'type';
const amountKey = 'amount';

const balanceByType = (tx, typeKey, amountKey) => {
  const result = tx.reduce((obj, el) => {
    obj[el[typeKey]] = (obj[el[typeKey]] || 0) + el[amountKey];
    return obj
  }, {})

  if(result.income && result.expense) {
    return {...result, total: result.income - result.expense}
  }

  return result
}

// Вызов:
const result = balanceByType(tx, typeKey, amountKey);

// Ожидаемый результат:
const expected = { income: 1500, expense: 500, total: 1000 };