import { couponsService } from "../services/coupons.service";
import { productsService } from "../services/products.service";

test("CRUD de produtos utiliza a camada de serviços Axios", async () => {
  const created = await productsService.create({
    name: "Produto de teste",
    sku: "TEST-001",
    category: "Testes",
    price: 100,
    stock: 5,
    status: "Ativo",
    imageFront: "/products/drop-20.webp",
    imageBack: "/products/drop-19.webp",
    color: "Preto",
    sizes: ["M"],
    stockBySize: { PP: 0, P: 0, M: 5, G: 0, GG: 0, G1: 0, G2: 0 },
  });
  expect((await productsService.list()).some((item) => item.id === created.id)).toBe(true);

  const updated = await productsService.update(created.id, { stock: 9 });
  expect(updated.stock).toBe(9);

  await productsService.remove(created.id);
  expect((await productsService.list()).some((item) => item.id === created.id)).toBe(false);
});

test("cupons podem ser cadastrados, desativados e excluídos via serviço", async () => {
  const coupon = await couponsService.create("TESTE20");
  expect(coupon.active).toBe(true);
  expect((await couponsService.toggle(coupon.id, false)).active).toBe(false);
  await couponsService.remove(coupon.id);
  expect((await couponsService.list()).some((item) => item.id === coupon.id)).toBe(false);
});
