const ProductService = require('../src/productService');


const mockProductRepo = {
  findAll: jest.fn(),
  findById: jest.fn(),
  save: jest.fn(),
};

describe('ProductService (Async & Mocks)', () => {
  let service;

  beforeEach(() => {

    jest.clearAllMocks();
    service = new ProductService(mockProductRepo);
  });


  describe('getById()', () => {
    it('debería devolver el producto correctamente cuando existe', async () => {
      const mockProduct = { id: 10, name: 'Teclado Mecánico', price: 85 };
      mockProductRepo.findById.mockResolvedValue(mockProduct);

      const result = await service.getById(10);

      expect(result).toEqual(mockProduct);
      expect(mockProductRepo.findById).toHaveBeenCalledWith(10);
      expect(mockProductRepo.findById).toHaveBeenCalledTimes(1);
    });

    it('debería lanzar un error si el producto no existe', async () => {
      mockProductRepo.findById.mockResolvedValue(null);

      await expect(service.getById(99)).rejects.toThrow('Producto con ID 99 no encontrado.');
      expect(mockProductRepo.findById).toHaveBeenCalledWith(99);
    });
  });


  describe('getByCategory()', () => {
    const sampleProducts = [
      { id: 1, name: 'Mouse', category: 'Tech' },
      { id: 2, name: 'Silla', category: 'Furniture' },
      { id: 3, name: 'Monitor', category: 'Tech' },
    ];

    it('debería devolver solo los productos que pertenecen a la categoría especificada', async () => {
      mockProductRepo.findAll.mockResolvedValue(sampleProducts);

      const result = await service.getByCategory('Tech');

      expect(result).toHaveLength(2);
      expect(result).toEqual([
        { id: 1, name: 'Mouse', category: 'Tech' },
        { id: 3, name: 'Monitor', category: 'Tech' },
      ]);
    });

    it('debería devolver un array vacío si la categoría no tiene productos asociados', async () => {
      mockProductRepo.findAll.mockResolvedValue(sampleProducts);

      const result = await service.getByCategory('Clothing');

      expect(result).toHaveLength(0);
      expect(result).toEqual([]);
    });
  });


  describe('searchByName()', () => {
    const sampleProducts = [
      { id: 1, name: 'Laptop Gamer' },
      { id: 2, name: 'Audífonos Bluetooth' },
      { id: 3, name: 'Mouse pad' },
    ];

    it('debería realizar una búsqueda exitosa por coincidencias en el nombre', async () => {
      mockProductRepo.findAll.mockResolvedValue(sampleProducts);

      const result = await service.searchByName('Gamer');

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Laptop Gamer');
    });

    it('debería ser completamente insensible a mayúsculas y minúsculas (case-insensitive)', async () => {
      mockProductRepo.findAll.mockResolvedValue(sampleProducts);


      const result = await service.searchByName('laptop');

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Laptop Gamer');
    });

    it('debería lanzar un error si la query de búsqueda está vacía o son solo espacios', async () => {
      await expect(service.searchByName('')).rejects.toThrow('La consulta de búsqueda no puede estar vacía.');
      await expect(service.searchByName('   ')).rejects.toThrow('La consulta de búsqueda no puede estar vacía.');
      
      // El repositorio no debería llamarse bajo este escenario de error temprano
      expect(mockProductRepo.findAll).not.toHaveBeenCalled();
    });
  });


  describe('create()', () => {
    it('debería llamar a save() una sola vez y retornar el producto si los datos son válidos', async () => {
      const validProduct = { name: 'Escritorio L', price: 150 };
      const savedProduct = { id: 101, ...validProduct };
      
      mockProductRepo.save.mockResolvedValue(savedProduct);

      const result = await service.create(validProduct);

      expect(result).toEqual(savedProduct);
      expect(mockProductRepo.save).toHaveBeenCalledTimes(1);
      expect(mockProductRepo.save).toHaveBeenCalledWith(validProduct);
    });

    it('debería lanzar un error si falta el nombre del producto y no llamar al repositorio', async () => {
      const invalidProduct = { price: 200 };

      await expect(service.create(invalidProduct)).rejects.toThrow('El nombre del producto es obligatorio.');
      expect(mockProductRepo.save).not.toHaveBeenCalled();
    });

    it('debería lanzar un error si el precio es negativo, cero o no está definido', async () => {
      const productWithNegativePrice = { name: 'Mesa', price: -5 };
      const productWithZeroPrice = { name: 'Mesa', price: 0 };
      const productWithoutPrice = { name: 'Mesa' };

      await expect(service.create(productWithNegativePrice)).rejects.toThrow('El precio debe ser un número mayor a 0.');
      await expect(service.create(productWithZeroPrice)).rejects.toThrow('El precio debe ser un número mayor a 0.');
      await expect(service.create(productWithoutPrice)).rejects.toThrow('El precio debe ser un número mayor a 0.');
      
      expect(mockProductRepo.save).not.toHaveBeenCalled();
    });
  });
});