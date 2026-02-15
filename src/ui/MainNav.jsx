function MainNav({ children, ...props }) {
  return (
    <nav>
      <ul className="flex flex-col gap-[0.8rem]" {...props}>
        {children}
      </ul>
    </nav>
  );
}

export default MainNav;
