"use client";

import Input from "./ui/Input";
import { useEffect, useState } from "react";
import Button from "./ui/Button";
import { CloseHandVectorArray } from "./display/CloseHandVector";
import { OpenHandVectorArray } from "./display/OpenHandVector";
import ManicureVector from "./animation/ManicureVector";
import TeaserTab from "./ui/TeaserTab";
import Header from "./ui/Header";

type SignupModalProps = {
  data: {
    brand: string;
    signup: {
      headline: string;
      description: string;
      label: string;
      placeholder: string;
      cta: string;
      dismiss: string;
    };
    loading: {
      message: string;
    };
    success: {
      headline: string;
      description: string;
      cta: string;
    };
    error: {
      headline: string;
      description: string;
      cta: string;
    };
  };
};

type ModalStatus = "signup" | "loading" | "success" | "error";

const SignupModal = ({ data }: SignupModalProps) => {
  const [status, setStatus] = useState<ModalStatus>("signup");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const animationFrame = window.requestAnimationFrame(() => setIsOpen(true));
    return () => window.cancelAnimationFrame(animationFrame);
  }, []);

  useEffect(() => {
    if (status !== "loading") return;

    const timer = window.setTimeout(() => setStatus("success"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const closeModal = () => {
    setIsOpen(false);
    setStatus("signup");
  };

  const handleSubmit = (value: string, isValid: boolean) => {
    if (!value.trim() || !isValid) {
      return;
    }

    setStatus("loading");
  };

  const renderContent = () => {
    switch (status) {
      case "loading":
        return (
          <div className="form__header items-center">
            <ManicureVector />
            <p className="form__headline">{data.loading.message}</p>
          </div>
        );
      case "success":
        return (
          <div className="form__header items-center gap-4">
            <div className="flex flex-col items-center">
              <h1 className="form__headline">{data.success.headline}</h1>
              <h2 className="form__copy">{data.success.description}</h2>
            </div>
            <Button cta={data.success.cta} onClick={closeModal} />
          </div>
        );
      case "signup":
      default:
        return (
          <>
            <div className="form__header">
              <h1 className="form__headline">{data.signup.headline}</h1>
              <h2 className="form__copy">{data.signup.description}</h2>
            </div>
            <div className="form__input-wrap lg:gap-4">
              <Input
                placeholder={data.signup.placeholder}
                cta={data.signup.cta}
                onSubmit={handleSubmit}
              />
              <button
                type="button"
                className="form__dismiss-btn"
                onClick={closeModal}
              >
                <p className="form__dismiss-txt btn-hover__transition">
                  {data.signup.dismiss}
                </p>
              </button>
            </div>
          </>
        );
    }
  };

  return (
    <>
      <TeaserTab onClick={() => setIsOpen(true)} label={data.signup.cta} />
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs transition-opacity duration-500 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={closeModal}
      >
        <div
          className={`main-wrap relative max-w-237.5 rounded-2xl overflow-hidden transition-transform duration-600 ease-out bg-background ${isOpen ? "translate-y-0" : "translate-y-full"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <Header onClick={closeModal} label={data.signup.label} />
          <div className="form-wrap justify-center px-7 gap-4 min-h-76 lg:flex-1 relative">
            {status === "success" ? (
              <OpenHandVectorArray />
            ) : status === "signup" ? (
              <CloseHandVectorArray />
            ) : null}
            {renderContent()}
          </div>
        </div>
      </div>
    </>
  );
};
export default SignupModal;
