class ProductService {
  constructor(productRepository) {
    this.repo = productRepository; // Dependencia inyectada (mock en el test)
  }

  async getById(id) {
    const product = await this.repo.findById(id);
    if (!product) {
      throw new Error(`Producto con ID ${id} no encontrado.`);
    }
    return product;
  }

  async getByCategory(category) {
    const allProducts = await this.repo.findAll();
    return allProducts.filter(product => product.category === category);
  }

  async searchByName(query) {
    if (!query || query.trim() === '') {
      throw new Error('La consulta de búsqueda no puede estar vacía.');
    }
    const allProducts = await this.repo.findAll();
    return allProducts.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase())
    );
  }

  async create(productData) {
    if (!productData.name) {
      throw new Error('El nombre del producto es obligatorio.');
    }
    if (productData.price === undefined || productData.price <= 0) {
      throw new Error('El precio debe ser un número mayor a 0.');
    }

    return await this.repo.save(productData);
  }
}

module.exports = ProductService;
