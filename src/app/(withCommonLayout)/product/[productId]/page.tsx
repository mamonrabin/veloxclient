import ColorOrSizeFunction from "@/src/components/card/ColorOrSizeFunction";
import AddBtn from "@/src/components/cart/AddBtn";
import PreOrderBtn from "@/src/components/productDetails/PreOrderBtn";
import ProductAccordion from "@/src/components/productDetails/ProductAccordion";
import ProductImages from "@/src/components/productDetails/ProductImages";
import ReletiveProducts from "@/src/components/productDetails/ReletiveProducts";

const page = async () => {
  //   const product = await getProductById(params.productId);
  //   const { thumbelImage,title, description, details, availability, color, code, price, video,images } = product;
  return (
    <div className="Container py-2 mt-6">
      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <ProductImages />
        </div>
        <div>
          <div>
            <h2 className="text-xl mt-2 sm:text-2xl uppercase font-semibold">
              Zara Women Leather Bag
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-2 font-medium text-lg border-b pb-2">
              <p>TK.1200.00</p>
              <p className="text-red-500 line-through text-base">TK.1250.00</p>
            </div>

            <p className="mt-4 text-gray-600 text-sm sm:text-base">
              <span className="font-medium">Product Code:</span> ZARGANZ2045
            </p>
            <p className="mt-2 text-sm sm:text-base">
              <span className="font-medium">Availability:</span>{" "}
              <span className="text-green-600 font-semibold">In Stock</span>
            </p>

            <p className="mt-3 text-gray-500 text-sm sm:text-base leading-relaxed">
              Model is 59 wearing Size XS. A subtle, complex, and easy-to-use
              template for modern eCommerce styling with a sleek design and
              user-friendly layout.
            </p>

            {/* <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-4">
                             {colorList &&
                               colorList.map((clr: string, i: number) => (
                                 <p
                                   key={i}
                                   className="px-3 py-2 text-center border hover:border-primary font-medium uppercase text-xs sm:text-sm text-gray-600 hover:text-primary transition-all duration-300 cursor-pointer"
                                 >
                                   {clr.toUpperCase()}
                                 </p>
                               ))}
                           </div> */}
            <ColorOrSizeFunction/>
          </div>

          <div className=" mt-4">
            <div className="mt-5">
                <AddBtn
                  counterBtn={true}
                  addcartBtn={true}
                  buyBtn={true}
                  counterStyle="py-2 w-40"
                />
              </div>
          </div>

          <div className="mt-6"><ProductAccordion  /></div>

          <div><PreOrderBtn/></div>
        </div>
      </div>

      <div><ReletiveProducts /></div>

      <div>{/* <RecientViewProducts/> */}</div>
    </div>
  );
};

export default page;
