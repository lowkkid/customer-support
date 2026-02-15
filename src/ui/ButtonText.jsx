function ButtonText({ children, ...props }) {
  return (
    <button
      className="text-brand-600 font-medium text-center transition-all duration-300 bg-none border-none rounded-sm hover:text-brand-700 active:text-brand-700"
      {...props}
    >
      {children}
    </button>
  );
}

export default ButtonText;
