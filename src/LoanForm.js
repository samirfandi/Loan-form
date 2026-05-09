import { useState } from "react";
import Modal from "./Modal";
import { getByDisplayValue } from "@testing-library/dom";

export default function LoanForm() {
  const [loanForm, setLoanForm] = useState({
    name: "",
    phoneNumber: "",
    age: "",
    salary: "",
    isEmployee: false,
  });

  const [showModal, setShowModal] = useState(false);

  let btnReq =
    loanForm.name === "" || loanForm.age === "" || loanForm.phoneNumber === "";

  let errorMessage = null;

  if (loanForm.age > 64 || loanForm.age < 18) {
    errorMessage = "The age is not allowed";
  } else if (
    loanForm.phoneNumber.length < 10 ||
    loanForm.phoneNumber.length > 13
  ) {
    errorMessage = "Phone number format is incorrect";
  }

  function submitBtn(e) {
    e.preventDefault();
    setShowModal(true);
  }

  function hideModal() {
    if (showModal) {
      setShowModal(false);
    }
  }

  return (
    <div onClick={hideModal} className="flex">
      <form className="flex" id="loanForm">
        <h1> Requisting a Loan</h1>
        <hr />
        <label> Name :</label>
        <input
          type="name"
          className="input"
          placeholder="Please enter your name "
          value={loanForm.name}
          onChange={(e) => {
            setLoanForm({ ...loanForm, name: e.target.value });
          }}
        />
        <label> Phone number :</label>
        <input
          className="input"
          placeholder="Please enter your phone number"
          value={loanForm.phoneNumber}
          onChange={(e) => {
            setLoanForm({ ...loanForm, phoneNumber: e.target.value });
          }}
        />
        <label>Age :</label>
        <input
          className="input"
          placeholder="Please enter your age"
          value={loanForm.age}
          onChange={(e) => {
            setLoanForm({ ...loanForm, age: e.target.value });
          }}
        />
        <label>Are you an employee ?</label>
        <input
          type="checkbox"
          className="input"
          checked={loanForm.isEmployee}
          onChange={(e) => {
            setLoanForm({ ...loanForm, isEmployee: e.target.checked });
          }}
        />
        <label> Salary :</label>
        <select
          placeholder="Please enter your salary range "
          className="input"
          value={loanForm.salary}
          onChange={(e) => {
            setLoanForm({ ...loanForm, salary: e.target.value });
          }}
        >
          <option> select a salary range </option>
          <option> Less than 2000$</option>
          <option> Between 2000$ and 4000$</option>
          <option> Above 4000$</option>
        </select>

        <button
          type="submit"
          id={btnReq ? "disabledBtn" : "activeBtn"}
          disabled={btnReq}
          onClick={submitBtn}
        >
          Submit
        </button>

        <Modal
          isVisible={showModal}
          message={"The forme has been submitted successefuly "}
          error={errorMessage}
        />
      </form>
    </div>
  );
}
