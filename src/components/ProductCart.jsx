const productsData = [
  {
    categoryId: 1,
    products: [
      { title: '60 UC', price: '$1.50' },
      { title: '120 UC', price: '$2.70' },
      { title: '180 UC', price: '$3.50' },
    ]
  },
  {
    categoryId: 2,
    products: [
      { title: '100 UC', price: '$2.00' },
      { title: '200 UC', price: '$4.00' },
    ]
  },
  // Add other categories as needed
];

export default function Products({ categoryId }) {
  const categoryProducts = productsData.find(p => p.categoryId === categoryId)?.products;

  return (
    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {categoryProducts ? (
        categoryProducts.map((product, index) => (
          <div key={index} className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-center">
              <h4 className="text-lg font-bold">{product.title}</h4>
              <p className="text-gray-600">{product.price}</p>
            </div>
          </div>
        ))
      ) : (
        <p className="text-center">No products available for this category.</p>
      )}
    </div>
  );
}
