type InputProps = {
  placeholder: string;
};

const Input = ({ placeholder }: InputProps) => {
  return (
    <form className="form__form-comp">
      <input
        type="email"
        required
        placeholder={placeholder}
        className="form__input"
      />
    </form>
  );
};
export default Input;
