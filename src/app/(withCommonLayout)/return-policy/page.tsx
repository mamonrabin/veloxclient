import React from "react";

const page = () => {
  return (
    <div className="Container py-16 lg:px-60">
      <h2 className="text-center md:text-2xl text-2xl font-bold uppercase tracking-[4px]">
        Exchange/return policy
      </h2>

      <p className="mt-8 font-medium text-[#FF8000] leading-6">
        Kindly be informed that returns are only applicable under the condition
        that you have thoroughly inspected the item upon delivery and are
        returning it to the same delivery personnel. Once the package has been
        opened, and you have accepted the item, we regret to inform you that
        return requests will not be accepted. However, we do offer the option of
        exchanging the product.
      </p>

      <p className="mt-8 font-bold">
        Please note that we do not entertain returns or exchanges based on
        personal preference, such as a change of mind or a dislike for the color
        or design. It is essential to consider this policy before making your
        purchase.
      </p>

      <p className="mt-6 text-gray-600">
        Should you opt for an return or exchange,inform us within 7 days. please
        be aware that, the process of exchange may take between 1 to 3 days for
        regular items and up to 25 days for pre-order items. We kindly request
        you to place your order with careful consideration, ensuring it aligns
        with your preferences.
      </p>

      <div className="mt-6">
        <p className="font-bold">Damages and issues:</p>
        <p className="mt-4 text-gray-600">
          Please inspect your order upon reception and contact us immediately if
          the item is defective, damaged or if you receive the wrong item, so
          that we can evaluate the issue and make it right.
        </p>
      </div>

      <div className="mt-6">
        <p className="font-bold">Exceptions / non-returnable items</p>
        <p className="mt-4 text-gray-600">
          Please inspect your order upon reception and contact us immediately if
          the item is defective, damaged or if you receive the wrong item, so
          that we can evaluate the issue and make it right.
        </p>
      </div>

      <div className="mt-6">
        <p className="font-bold">Exchanges:</p>
        <p className="mt-4 text-gray-600">
          The fastest way to ensure you get what you want is to return the item
          you have, and once the return is accepted, make a separate purchase
          for the new item or contact us to adjust your order.
        </p>
      </div>

      <div className="mt-6">
        <p className="font-bold">Refunds:</p>
        <p className="mt-4 text-gray-600">
          We would like to bring to your attention that, owing to various
          external factors including air flight disruptions, customs procedures,
          supply chain challenges, international market lockdowns, natural
          disasters affecting international markets, holidays, or unforeseen
          incidents occurring both in Bangladesh and with our international
          suppliers, there may be an additional delay of 25 days for the
          delivery of pre-order items. Consequently, we regret to inform you
          that partial payment refunds for pre-order items will only be
          processed after a total of 50 days from the initial purchase date.
        </p>
      </div>
    </div>
  );
};

export default page;
