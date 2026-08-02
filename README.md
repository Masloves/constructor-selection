# Constructor Selection

![Component Demo](./src/docs/preview.gif)

Тестовое задание на React + TypeScript.

Реализован универсальный компонент `ConstructorSelection`, который принимает произвольный контент через `children`. В качестве примера использования реализован выбор города и страны с поиском.

## Возможности

- Универсальный переиспользуемый компонент `ConstructorSelection`
- Выбор города или страны
- Поиск по списку
- Отображение различных состояний компонента:
  - без выбранного значения;
  - раскрытое состояние;
  - выбранное значение.
- Адаптивная верстка
- CSS Modules
- SVG-иконки как React-компоненты

## Стек

- React 18
- TypeScript
- Vite
- CSS Modules

## Структура проекта

```
src
├── assets
├── components
│   ├── CitySelector
│   ├── ConstructorSelection
│   ├── CountrySelector
│   ├── EmptyState
|   ├── SearchInput
├── data
├── styles
└── types
```

## Установка

```bash
npm install
```

## Запуск

```bash
npm run dev
```

## Что можно улучшить

- закрытие компонента по клику вне области;
- управление с клавиатуры;
- анимация открытия/закрытия;
- виртуализация больших списков;
- покрытие тестами (React Testing Library).
