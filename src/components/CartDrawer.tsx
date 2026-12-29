"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { BRAND, STORES } from "@/data/catalog";
import { formatVnd } from "@/lib/format";
import { useCart } from "./CartContext";
import {
  CheckIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from "./Icons";

type DeliveryMethod = "delivery" | "pickup";

export function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    totalSavings,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    getProductById,
  } = useCart();

  const [step, setStep] = useState<"cart" | "checkout" | "success">("cart");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("delivery");
  const [address, setAddress] = useState("");
  const [pickupStoreId, setPickupStoreId] = useState(STORES[0].id);
  const [note, setNote] = useState("");
  const [formError, setFormError] = useState("");
  const [orderSummary, setOrderSummary] = useState<{
    code: string;
    total: number;
    method: DeliveryMethod;
    locationLabel: string;
  } | null>(null);

  useEffect(() => {
    if (!isCartOpen) {
      const t = window.setTimeout(() => {
        if (step === "success") setStep("cart");
        setFormError("");
      }, 260);
      return () => window.clearTimeout(t);
    }
  }, [isCartOpen, step]);

  if (!isCartOpen) return null;

  const shippingFee = deliveryMethod === "pickup" || subtotal >= 500000 ? 0 : 25000;
  const grandTotal = subtotal + shippingFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setFormError("Vui lòng nhập họ và tên của bạn.");
      return;
    }
    if (!/^[0-9+\s]{9,14}$/.test(phone.trim())) {
      setFormError("Vui lòng nhập số điện thoại hợp lệ (9–11 số).");
      return;
    }
    if (deliveryMethod === "delivery" && !address.trim()) {
      setFormError("Vui lòng nhập địa chỉ nhận hàng tại TP. HCM hoặc tỉnh/thành.");
      return;
    }

    const pickupStore = STORES.find((s) => s.id === pickupStoreId) ?? STORES[0];
    const code = `ANNA-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderSummary({
      code,
      total: grandTotal,
      method: deliveryMethod,
      locationLabel:
        deliveryMethod === "delivery" ? address.trim() : pickupStore.address,
    });
    setFormError("");
    clearCart();
    setStep("success");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng ANNA clothing"
    >
      <div
        className="absolute inset-0 bg-[#1F1B18]/45 backdrop-blur-[2px]"
        onClick={closeCart}
      />

      <aside className="relative w-full max-w-md h-full bg-[#FAF8F4] border-l border-[#E6DFD3] shadow-2xl flex flex-col animate-slide-in-right">
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-white border-b border-[#E6DFD3] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-normal uppercase tracking-[0.06em] text-[#1F1B18]">
              {step === "cart"
                ? "Giỏ hàng"
                : step === "checkout"
                  ? "Đặt hàng"
                  : "Hoàn tất"}
            </h2>
            {step === "cart" && (
              <p className="text-[11px] text-[#6F665D]">
                {itemCount} sản phẩm đã chọn
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-2 text-[#1F1B18] hover:text-[#8E2A2F] transition-colors cursor-pointer"
            aria-label="Đóng giỏ hàng"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === "success" && orderSummary ? (
            <div className="py-10 text-center flex flex-col items-center">
              <span className="w-14 h-14 rounded-full bg-[#8E2A2F] text-white flex items-center justify-center mb-5">
                <CheckIcon className="w-7 h-7" />
              </span>
              <h3 className="font-serif text-2xl uppercase tracking-[0.05em] text-[#1F1B18]">
                Cảm ơn bạn đã đặt hàng
              </h3>
              <p className="mt-2 text-xs text-[#6F665D] leading-relaxed max-w-xs">
                Mã đơn demo:{" "}
                <strong className="text-[#1F1B18]">{orderSummary.code}</strong>.
                Nhân viên ANNA sẽ liên hệ xác nhận trong thời gian sớm nhất.
              </p>

              <div className="mt-6 w-full p-4 bg-white border border-[#E6DFD3] text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#6F665D]">Người nhận</span>
                  <span className="font-medium text-[#1F1B18]">{customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6F665D]">Số điện thoại</span>
                  <span className="font-medium text-[#1F1B18]">{phone}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6F665D] shrink-0">
                    {orderSummary.method === "delivery" ? "Giao tới" : "Nhận tại"}
                  </span>
                  <span className="font-medium text-[#1F1B18] text-right">
                    {orderSummary.locationLabel}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#E6DFD3] flex justify-between text-sm">
                  <span className="text-[#1F1B18]">Tổng thanh toán</span>
                  <span className="font-medium text-[#8E2A2F] tabular-nums">
                    {formatVnd(orderSummary.total)}
                  </span>
                </div>
              </div>

              <div className="mt-6 w-full grid grid-cols-2 gap-2.5 text-[11px] uppercase tracking-[0.12em]">
                <a
                  href={BRAND.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 bg-[#1F1B18] text-white text-center hover:bg-[#3A322C] transition-colors"
                >
                  Xác nhận Messenger
                </a>
                <a
                  href={BRAND.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 bg-[#8E2A2F] text-white text-center hover:bg-[#742024] transition-colors"
                >
                  Chat Zalo
                </a>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="mt-4 text-xs text-[#6F665D] underline underline-offset-4 hover:text-[#1F1B18] cursor-pointer"
              >
                Tiếp tục xem sản phẩm
              </button>
            </div>
          ) : step === "checkout" ? (
            <form
              id="anna-checkout-form"
              onSubmit={handleCheckoutSubmit}
              className="space-y-4"
            >
              <button
                type="button"
                onClick={() => {
                  setStep("cart");
                  setFormError("");
                }}
                className="text-[11px] uppercase tracking-[0.12em] text-[#6F665D] hover:text-[#1F1B18] underline underline-offset-4 cursor-pointer"
              >
                ← Quay lại giỏ hàng
              </button>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#6F665D] mb-1.5">
                  Họ và tên *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nguyễn Minh Anh"
                  className="w-full h-10 px-3.5 bg-white border border-[#D8CFC0] text-xs text-[#1F1B18] focus:outline-none focus:border-[#1F1B18]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#6F665D] mb-1.5">
                  Số điện thoại / Zalo *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0902 757 892"
                  className="w-full h-10 px-3.5 bg-white border border-[#D8CFC0] text-xs text-[#1F1B18] focus:outline-none focus:border-[#1F1B18]"
                />
              </div>

              <div>
                <span className="block text-[10px] uppercase tracking-[0.14em] text-[#6F665D] mb-1.5">
                  Hình thức nhận hàng
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod("delivery")}
                    className={`py-2.5 px-3 border text-[11px] transition-colors cursor-pointer ${
                      deliveryMethod === "delivery"
                        ? "bg-[#1F1B18] text-white border-[#1F1B18]"
                        : "bg-white text-[#4C453E] border-[#D8CFC0]"
                    }`}
                  >
                    Giao hàng tận nơi
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod("pickup")}
                    className={`py-2.5 px-3 border text-[11px] transition-colors cursor-pointer ${
                      deliveryMethod === "pickup"
                        ? "bg-[#1F1B18] text-white border-[#1F1B18]"
                        : "bg-white text-[#4C453E] border-[#D8CFC0]"
                    }`}
                  >
                    Thử &amp; lấy tại shop
                  </button>
                </div>
              </div>

              {deliveryMethod === "delivery" ? (
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#6F665D] mb-1.5">
                    Địa chỉ nhận hàng *
                  </label>
                  <textarea
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Số nhà, tên đường, phường/xã, quận/huyện..."
                    className="w-full p-3 bg-white border border-[#D8CFC0] text-xs text-[#1F1B18] focus:outline-none focus:border-[#1F1B18] resize-none"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#6F665D] mb-1.5">
                    Chọn chi nhánh giữ mẫu
                  </label>
                  <select
                    value={pickupStoreId}
                    onChange={(e) => setPickupStoreId(e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-[#D8CFC0] text-xs text-[#1F1B18] focus:outline-none focus:border-[#1F1B18]"
                  >
                    {STORES.map((store) => (
                      <option key={store.id} value={store.id}>
                        {store.address}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#6F665D] mb-1.5">
                  Ghi chú thêm (tùy chọn)
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Chiều cao/cân nặng để shop tư vấn thêm..."
                  className="w-full h-10 px-3.5 bg-white border border-[#D8CFC0] text-xs text-[#1F1B18] focus:outline-none focus:border-[#1F1B18]"
                />
              </div>

              {formError && (
                <p className="text-[11px] text-[#8E2A2F]" role="alert">
                  {formError}
                </p>
              )}

              <p className="text-[10px] text-[#8C8277] leading-relaxed">
                * Đây là form đặt hàng demo: đơn hàng chỉ mô phỏng xác nhận tại
                trình duyệt và chưa phát sinh thanh toán thật.
              </p>
            </form>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-2xl text-[#1F1B18]">
                Giỏ hàng đang trống
              </p>
              <p className="mt-2 text-xs text-[#6F665D] font-light">
                Khám phá ngay các mẫu đầm, set bộ &amp; áo dài freesize ngọt ngào
                từ ANNA.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-6 px-7 py-2.5 bg-[#1F1B18] text-white text-[11px] uppercase tracking-[0.14em] hover:bg-[#8E2A2F] transition-colors cursor-pointer"
              >
                Chọn sản phẩm
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Free ship progress hint */}
              <div className="px-3.5 py-2.5 bg-white border border-[#E6DFD3] text-[11px] text-[#4C453E]">
                {subtotal >= 500000 ? (
                  <span className="text-[#8E2A2F] font-medium">
                    Đơn hàng đủ điều kiện miễn phí giao hàng!
                  </span>
                ) : (
                  <span>
                    Mua thêm{" "}
                    <strong className="text-[#1F1B18] tabular-nums">
                      {formatVnd(500000 - subtotal)}
                    </strong>{" "}
                    để được miễn phí giao hàng (hoặc nhận miễn phí tại 3 shop).
                  </span>
                )}
              </div>

              {items.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <div
                    key={item.productId}
                    className="flex gap-3.5 p-3 bg-white border border-[#E6DFD3]"
                  >
                    <div className="relative w-20 aspect-[3/4] bg-[#F3EEE5] shrink-0 overflow-hidden">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="80px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-xs uppercase tracking-[0.1em] font-medium text-[#1F1B18] truncate">
                            {product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeItem(item.productId)}
                            className="text-[#9A9188] hover:text-[#8E2A2F] transition-colors cursor-pointer shrink-0"
                            aria-label={`Xóa ${product.name}`}
                          >
                            <TrashIcon className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[10px] text-[#6F665D] mt-0.5">
                          {product.color} · Freesize
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2">
                        <div className="inline-flex items-center border border-[#E6DFD3]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity - 1)
                            }
                            className="w-7 h-7 flex items-center justify-center text-[#1F1B18] hover:bg-[#F3EEE5] cursor-pointer"
                            aria-label="Giảm số lượng"
                          >
                            <MinusIcon className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity + 1)
                            }
                            className="w-7 h-7 flex items-center justify-center text-[#1F1B18] hover:bg-[#F3EEE5] cursor-pointer"
                            aria-label="Tăng số lượng"
                          >
                            <PlusIcon className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-xs font-medium text-[#1F1B18] tabular-nums">
                          {formatVnd(product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {step !== "success" && items.length > 0 && (
          <div className="px-6 py-5 bg-white border-t border-[#E6DFD3] space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#6F665D]">
                <span>Tạm tính</span>
                <span className="tabular-nums text-[#1F1B18]">
                  {formatVnd(subtotal)}
                </span>
              </div>
              {totalSavings > 0 && (
                <div className="flex justify-between text-[#8E2A2F]">
                  <span>Tiết kiệm End of Season Sale</span>
                  <span className="tabular-nums">-{formatVnd(totalSavings)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6F665D]">
                <span>Phí giao hàng</span>
                <span className="tabular-nums text-[#1F1B18]">
                  {shippingFee === 0 ? "Miễn phí" : formatVnd(shippingFee)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E6DFD3] flex justify-between items-baseline">
                <span className="text-xs uppercase tracking-[0.12em] font-medium text-[#1F1B18]">
                  Tổng cộng
                </span>
                <span className="font-serif text-2xl text-[#8E2A2F] tabular-nums leading-none">
                  {formatVnd(grandTotal)}
                </span>
              </div>
            </div>

            {step === "cart" ? (
              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="w-full py-3.5 bg-[#1F1B18] text-[#FAF8F4] text-[11px] uppercase tracking-[0.16em] font-medium hover:bg-[#8E2A2F] transition-colors cursor-pointer"
              >
                Tiến hành đặt hàng
              </button>
            ) : (
              <button
                type="submit"
                form="anna-checkout-form"
                className="w-full py-3.5 bg-[#8E2A2F] text-white text-[11px] uppercase tracking-[0.16em] font-medium hover:bg-[#742024] transition-colors cursor-pointer"
              >
                Xác nhận đặt hàng
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
