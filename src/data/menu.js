// Kafenin real menyusu (src/images-dəki menyu şəkillərindən köçürülüb).
// Qiymətlər AZN-dir. `work` sahəsi olan içkilər sərgi divarında da asılıb:
// adına toxunanda həmin əsərin etiketi açılır.

const i = (name, price, work) => (work ? { name, price, work } : { name, price });

export const menu = [
  {
    id: 'ickiler',
    label: 'İçkilər',
    sections: [
      {
        title: 'İsti qəhvə',
        items: [
          i('Espresso', 4.6, 'espresso'),
          i('Americano', 6.7, 'amerikano'),
          i('Cappuccino', 7.6, 'kapucino'),
          i('Latte', 7.1, 'latte'),
          i('Hot Chocolate', 7.9),
          i('Cocoa', 6.4),
          i('Raff Coffee', 8.2, 'raf'),
          i('Mocha', 8.6),
          i('Spanish Latte', 8.4),
          i('Flat White', 6.5, 'flat'),
        ],
      },
      {
        title: 'İsti imza içkiləri',
        items: [
          i('Latte Sunset', 9.9),
          i('Lavender Cloud', 9.9),
          i('Citrus Sunrise', 9.9),
          i('Matcha Latte Blue Sky', 9.9, 'matca'),
        ],
      },
      {
        title: 'Soyuq qəhvə',
        items: [
          i('Iced Americano', 6.9, 'iced-amerikano'),
          i('Ice Latte', 7.2),
          i('Glace', 8.2),
          i('Affogato', 12),
          i('Ice Mocha', 8.4),
          i('Frappuccino', 9.2),
          i('Bumblebee Coffee', 9.4),
          i('Iced Raff', 9.5),
          i('Bubble Macadamia Coffee', 13),
        ],
      },
      {
        title: 'Soyuq imza içkiləri',
        items: [
          i('Iced Matcha Latte', 12),
          i('Coconut Matcha', 11),
          i('Mango Bumble Matcha', 14),
        ],
      },
      {
        title: 'Limonadlar',
        items: [
          i('Ginger-Orange Mix Lemonade', 11),
          i('Tropical Mix Lemonade', 11),
          i('Berry Mix Lemonade', 11),
          i('Crazy Melon', 11),
          i('Exotic Feijoa', 11),
          i('Cloud Lemonade', 11),
          i('Season Lemonade', 11),
          i('Mojito', 11),
          i('Churchill Lemonade', 7),
          i('Pear Aloe Breeze', 11),
          i('Rosy Lychee Dream', 11),
          i('Citrus Energy', 11),
          i('Rosy Citrus', 11),
        ],
      },
      {
        title: 'Soyuq çay',
        items: [
          i('Berry Mix', 8.4),
          i('Peach', 8.4),
          i('Lemon', 8.4),
          i('Melon-Mango', 8.4),
          i('Bubble Mango Peach', 14),
        ],
      },
      {
        title: 'Təzə şirələr',
        items: [
          i('Apple', 10),
          i('Carrot', 10),
          i('Orange', 10),
          i('Grapefruit', 10),
          i('Mix', 12),
        ],
      },
      {
        title: 'Sərinləşdirici içkilər',
        items: [
          i('Sirab, qazsız', 3.6),
          i('Sirab, qazlı', 3.6),
          i('Cola', 6),
          i('Cola Zero Sugar', 6),
          i('Fanta', 6),
          i('Sprite', 6),
          i('Tonic', 6),
          i('Red Bull', 8),
          i('Red Bull Sugarfree', 8),
          i('Red Bull Yellow', 8),
        ],
      },
      {
        title: 'İmza kokteylləri',
        items: [
          i('Head in the Clouds', 18),
          i('Cloud Colada', 18),
          i('Nitro Coffee Highball', 18),
          i('Smoky Coffee Old Fashioned', 18),
          i('Yuzu Coffee Garibaldi', 16),
          i('Ice Cold Alco Cocoa', 16),
          i('Irish Coffee Signature', 16),
          i('Coffee Negroni', 16),
          i('Campari Spritz', 18),
          i('Spicy Tropical Margarita', 18),
          i('Lavender Season', 18),
          i('Pink Gin & Tonic', 16),
        ],
      },
      {
        title: 'Klassik kokteyllər',
        items: [
          i('Aperol Spritz', 20),
          i('Cuba Libre', 16),
          i('French 75', 16),
          i('Whiskey Sour', 18),
          i('Daiquiri', 16),
          i('Gin & Tonic', 16),
          i('Long Island Iced Tea', 18),
          i('Mai Tai', 21),
          i('Classic Irish Coffee', 14),
          i('Vodka Sour', 18),
          i('Espresso Martini', 19),
          i('Classic Old Fashioned', 18),
        ],
      },
    ],
  },
  {
    id: 'metbex',
    label: 'Mətbəx',
    sections: [
      {
        title: 'Başlanğıc',
        items: [
          i('Bruschetta with Salmon and Avocado', 24),
          i('Bruschetta Beef', 21),
          i('Bruschetta Tuna', 18),
          i('Edamame', 8),
        ],
      },
      {
        title: 'Şorbalar',
        items: [
          i('Mushroom Cream Soup', 9),
          i('Tomato Cream Soup', 9),
          i('Chicken Noodle Soup', 9),
          i('Düşbərə', 9),
        ],
      },
      {
        title: 'İsti qəlyanaltılar',
        items: [
          i('BBQ Chicken Wings', 12),
          i('Fried Mozzarella Sticks', 14),
          i('Crispy Chicken Strips', 13),
          i('Crispy Beef Bites', 18),
          i('Shrimps Tempura', 18),
          i('French Fries', 6),
          i('Chicken Nuggets', 12),
          i('Nachos with Chicken', 14),
        ],
      },
      {
        title: 'Soyuq qəlyanaltılar',
        items: [i('Cheese Plate', 30)],
      },
      {
        title: 'Salatlar',
        items: [
          i('Caesar Salad with Chicken', 14),
          i('Smoked Roast Beef Salad with Honey Mustard', 18),
          i('Greek Salad', 12),
          i('Tuna Salad', 16),
          i('Shrimps Caesar Salad', 18),
        ],
      },
      {
        title: 'Bowl',
        items: [
          i('Shrimps Garlic Bowl', 22),
          i('Chicken Bowl', 15),
          i('Roast Beef Bowl', 19),
          i('Vegetable Bowl', 14),
        ],
      },
      {
        title: 'Burger və sendviçlər',
        items: [
          i('Beef Burger', 18),
          i('American Burger', 22),
          i('Mini Burger', 15),
          i('Club Sandwich Classic', 14),
          i('Salmon Diet Toast', 16),
          i('Roast Beef Sandwich', 16),
          i('Tuna Sandwich', 13),
          i('Crispy Chicken Sandwich', 11),
          i('Diet Chicken Sandwich', 14),
          i('Caesar Roll', 12),
          i('Beef Roll', 16),
          i('Hot Dog', 10),
        ],
      },
      {
        title: 'Əsas yeməklər',
        items: [
          i('Beef Stroganoff', 24),
          i('Chicken Breast with Baby Potatoes and Mushrooms', 18),
          i('Chicken Schnitzel', 18),
          i('Spaghetti Bolognese', 14),
          i('Chicken Kiev', 14),
          i('Mac and Cheese', 10),
        ],
      },
      {
        title: 'Meyvə',
        items: [
          i('Strawberry', 10),
          i('Plum', 10),
          i('Blueberry', 15),
          i('Apricot', 10),
          i('Cherry & Pomegranate', 15),
          i('Watermelon', 15),
          i('Melon', 15),
          i('Blackberry', 15),
          i('Nuts', 25),
          i('Fruit Plate', 26),
        ],
      },
      {
        title: 'Desert',
        items: [i('Vitrindəki desertlər', 12)],
      },
    ],
  },
];
