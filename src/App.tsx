import { useState } from "react"
import { Button } from "./components/ui/button"
import { FaUser } from "react-icons/fa"
import { GoNumber } from "react-icons/go"
import { MdEmail } from "react-icons/md"
import { RiLockPasswordFill } from "react-icons/ri"
import { toast } from "sonner"
import { Toaster } from "sonner"


type AuthFormData = {
  name: {
    value: string,
    error: boolean,
    validate: RegExp,
    style: string,
    textError: string
  },
  age: {
    value: string,
    error: boolean,
    validate: RegExp,
    style: string,
    textError: string
  },
  email: {
    value: string,
    error: boolean,
    validate: RegExp,
    style: string,
    textError: string
  },
  password: {
    value: string,
    error: boolean,
    validate: RegExp,
    style: string,
    textError: string
  }
}

const labels = {
  name: "Name",
  age: "Age",
  email: "Email",
  password: "Password"
}

const icons = {
  name: <FaUser />,
  age: <GoNumber />,
  email: <MdEmail />,
  password: <RiLockPasswordFill />
}

// // Style
// const style = {

// }


function Input({ item, onInput }) {

  const [key, formData] = item

  return (
    <div>
      <label htmlFor={key} className="ml-2">{labels[key]}</label>
      <div className={
        `${formData.style} flex justify-center items-center gap-2 border-2 pl-3 rounded-[10px] mt-2 bg-white`}>
        {icons[key]}
        <input
          type="text"
          name={key}
          id={key}
          value={formData.value}
          placeholder="John"
          className="w-full outline-0 px-2 py-2 pb-4 mt-2 rounded-[10px]"
          onChange={(e) => onInput(key, e.target.value)}
        />
      </div>

      {formData.error &&
        <div className="text-red-500 text-[14px] px-6">
          <p>{formData.textError}</p>
        </div>
      }
    </div>

  )
}



function App() {
  const [formData, setFormData] = useState<AuthFormData>({
    name: {
      value: "",
      error: false,
      validate: /^[a-zA-Z]+(?: [a-zA-Z]+)*$/,
      style: "border-gray-300",
      textError: "Name should only include letters. Avoid numbers or special symbols."
    },
    age: {
      value: "",
      error: false,
      validate: /^(1[6-9]|[2-8][0-9]|90)$/,
      style: "border-gray-300",
      textError: "Please enter your age using numbers between 16 and 90."
    },
    email: {
      value: "",
      error: false,
      validate: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      style: "border-gray-300",
      textError: "Your email must include '@' and a valid domain like '.com' or '.uz'."
    },
    password: {
      value: "",
      error: false,
      validate: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      style: "border-gray-300",
      textError: "Password must include uppercase and lowercase letters, numbers, and special characters."
    }
  })


  // <K extends keyof AuthFormData>(key: K, value: string)
  // (key: string, value: string)

  const [submittedData, setSubmittedData] = useState<any>(null)

  function handleChangeFormData<K extends keyof AuthFormData>(key: K, value: string) {
    // создаём временную копию с обновлённым значением
    const updatedForm = {
      ...formData,
      [key]: { ...formData[key], value }
    }



    // проверка по regex
    if (value.trim().length > 0 && !updatedForm[key].validate.test(value)) {
      updatedForm[key].error = true
      updatedForm[key].style = "border-red-300"
    } else {
      updatedForm[key].error = false
      updatedForm[key].style = "border-green-300"

    }

    if (value.trim() == "") {
      updatedForm[key].style = "border-gray-300"
    }



    setFormData(updatedForm)
  }



  // Здесь был useEffect, и в этом случае он не применим! вначале была ошибка потому что мы применили [formData] и он запустил бесконечный цикл.


  const submit = (e: any) => {
    e.preventDefault()

    const logData = formData

    console.log(logData);


  }

  // useEffect(() => {
  //   if (name.trim() === "") { setStyleName("border-gray-100"); setIncorrectName(false) }
  // }, [name])




  // console.log(Object.entries(formData))


  return (
    <>
      <main>
        <div className="w-full h-screen flex justify-center items-center gap-10">
          <div className="w-[500px] p-10 rounded-[10px] bg-gray-100">
            <form onSubmit={submit} className="flex flex-col gap-5">

              {
                Object.entries(formData).map((item, index) => (<Input key={index} item={item} onInput={handleChangeFormData} />))
              }


              <Button type="submit"
                onClick={() => {
                  const allValid = Object.values(formData).every(
                    field => field.value.trim() !== "" && field.error === false
                  )

                  if (allValid) {
                    toast.success("All good!")

                    setSubmittedData({
                      name: formData.name.value,
                      age: formData.age.value,
                      email: formData.email.value,
                      password: formData.password.value
                    })

                  } else {
                    toast.error("Please check the highlighted fields and correct the errors!")
                    setSubmittedData(null)
                  }
                }}
              >
                Submit
              </Button>
            </form>


          </div>

          <div>
            <div className="w-[500px] h-[560px] p-10 rounded-[10px] bg-gray-100">
              <h1 className="text-4xl text-center">Data</h1>
              {submittedData ? (
                <>
                  <p><strong>Name:</strong> {submittedData.name}</p>
                  <p><strong>Age:</strong> {submittedData.age}</p>
                  <p><strong>Email:</strong> {submittedData.email}</p>
                  <p><strong>Password:</strong> {submittedData.password}</p>
                </>
              ) : (
                <p className="text-gray-500 text-center mt-10">No data submitted yet</p>
              )}
            </div>
          </div>
        </div>



      </main >
      <Toaster position="top-center" richColors />
    </>
  )


}




export default App
