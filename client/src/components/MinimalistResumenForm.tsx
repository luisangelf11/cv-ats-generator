import { useMemo, useState } from "react";
import { Send } from "lucide-react";
import type {
  IEducation,
  IExperience,
  IPersonalReference,
  IRequestAPI,
} from "../interface/request";
import { useResumen } from "../hooks/useResumen";
import DynamicSection from "./DynamicSection";
import SendedMessage from "./SendedMessage";

const initialForm: IRequestAPI = {
  fullName: "",
  aboutMe: "",
  contacts: { email: "", phone: "", direction: "" },
  experiences: [],
  education: [],
  skills: [],
  personalReferences: [],
};

export default function MinimalistResumeForm() {
  //States
  const [formData, setFormData] = useState<IRequestAPI>(initialForm);

  //Hooks
  const { error, loading, reset, resumen, messageError, sendResumen, sended } =
    useResumen();

  //Memos
  const disableButton = useMemo(() => {
    return (
      formData.fullName === "" ||
      formData.aboutMe === "" ||
      formData.contacts.email === "" ||
      formData.contacts.phone === "" ||
      formData.contacts.direction === "" ||
      formData.experiences.length === 0 ||
      formData.education.length === 0 ||
      formData.skills.length === 0 ||
      formData.personalReferences.length === 0 ||
      formData.experiences.some((exp) => exp.company === "") ||
      formData.experiences.some((exp) => exp.position === "") ||
      formData.experiences.some((exp) => exp.description === "") ||
      formData.education.some((edu) => edu.schoolName === "") ||
      formData.education.some((edu) => edu.degree === "") ||
      formData.education.some((edu) => edu.description === "") ||
      formData.skills.some((skill) => skill === "") ||
      formData.personalReferences.some((ref) => ref.fullName === "") ||
      formData.personalReferences.some((ref) => ref.phone === "")
    );
  }, [formData]);

  //Handlers
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      contacts: { ...formData.contacts, [e.target.name]: e.target.value },
    });
  };

  const handleSkillChange = (index: number, value: string) => {
    const newSkills = [...formData.skills];
    newSkills[index] = value;
    setFormData({ ...formData, skills: newSkills });
  };

  const handleExperienceChange = (
    index: number,
    field: keyof IExperience,
    value: string
  ) => {
    const newExperiences = [...formData.experiences];
    newExperiences[index][field] = value;
    setFormData({ ...formData, experiences: newExperiences });
  };

  const handleEducationChange = (
    index: number,
    field: keyof IEducation,
    value: string
  ) => {
    const newEducation = [...formData.education];
    newEducation[index][field] = value;
    setFormData({ ...formData, education: newEducation });
  };

  const handlePersonalReferenceChange = (
    index: number,
    field: keyof IPersonalReference,
    value: string
  ) => {
    const newPersonalReferences = [...formData.personalReferences];
    newPersonalReferences[index][field] = value;
    setFormData({ ...formData, personalReferences: newPersonalReferences });
  };

  const handleToggleCurrentJob = (index: number, isChecked: boolean) => {
    const newExperiences = [...formData.experiences];
    newExperiences[index] = {
      ...newExperiences[index],
      to: isChecked ? "Presente" : "",
    };
    setFormData({ ...formData, experiences: newExperiences });
  };

  const handleToggleCurrentEducation = (index: number, isChecked: boolean) => {
    const newEducations = [...formData.education];
    newEducations[index] = {
      ...newEducations[index],
      to: isChecked ? "En Curso" : "",
    };
    setFormData({ ...formData, education: newEducations });
  };

  //Functions
  const addItem = <K extends keyof IRequestAPI>(
    field: K,
    schema: IRequestAPI[K] extends (infer U)[] ? U : never
  ) => {
    setFormData({
      ...formData,
      [field]: [
        ...(formData[field] as IEducation[] | string[] | IExperience[]),
        schema,
      ],
    });
  };

  const removeItem = (field: keyof IRequestAPI, index: number) => {
    const newList = (
      formData[field] as IEducation[] | string[] | IExperience[]
    ).filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newList });
  };

  if (!error && sended)
    return (
      <SendedMessage
        resumen={resumen}
        reset={() => {
          reset();
          setFormData(initialForm);
        }}
        firstName={formData.fullName.split(" ")[0]}
      />
    );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 font-sans">
      <div className="max-w-3xl mx-auto bg-white shadow-sm border border-gray-100 rounded-xl p-8">
        <header className="mb-10">
          <h1 className="text-3xl font-light text-gray-800 tracking-tight">
            Crear Perfil Profesional
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            Define tu trayectoria con un diseño limpio.
          </p>
        </header>

        <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
          <section className="space-y-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-500">
              Información Personal
            </h2>
            <input
              name="fullName"
              type="text"
              placeholder="Nombre Completo"
              className="w-full border-b border-gray-200 py-2 focus:border-indigo-500 outline-none transition-colors text-lg font-light"
              onChange={handleChange}
            />
            <textarea
              name="aboutMe"
              placeholder="Breve extracto profesional..."
              rows={3}
              className="w-full border border-gray-100 rounded-lg p-4 bg-gray-50/50 focus:bg-white focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
              onChange={handleChange}
            />
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {["email", "phone", "direction"].map((field) => (
              <div key={field}>
                <label className="block text-[10px] uppercase text-gray-400 mb-1">
                  {field}
                </label>
                <input
                  name={field}
                  onChange={handleContactChange}
                  className="w-full border-b border-gray-200 pb-1 outline-none focus:border-indigo-500 text-sm"
                />
              </div>
            ))}
          </section>

          <DynamicSection
            title="Experiencia Laboral"
            items={formData.experiences}
            onAdd={() =>
              addItem("experiences", {
                company: "",
                position: "",
                description: "",
                from: "",
                to: "",
              })
            }
            onRemove={(index) => removeItem("experiences", index)}
            renderInputs={(item, index) => (
              <div className="grid grid-cols-2 gap-4">
                <input
                  placeholder="Compañía"
                  className="col-span-1 border-b text-sm py-1 outline-none focus:border-indigo-400 bg-transparent"
                  onChange={(e) =>
                    handleExperienceChange(index, "company", e.target.value)
                  }
                />
                <input
                  placeholder="Cargo"
                  className="col-span-1 border-b text-sm py-1 outline-none focus:border-indigo-400 bg-transparent"
                  onChange={(e) =>
                    handleExperienceChange(index, "position", e.target.value)
                  }
                />

                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-gray-400 uppercase font-medium">
                    Desde
                  </span>
                  <input
                    type="month"
                    className="text-xs text-gray-600 outline-none bg-transparent"
                    onChange={(e) =>
                      handleExperienceChange(index, "from", e.target.value)
                    }
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-gray-400 uppercase font-medium">
                      Hasta
                    </span>
                    <label className="flex items-center gap-1 cursor-pointer group">
                      <input
                        type="checkbox"
                        className="w-3 h-3 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        checked={item.to === "Presente"}
                        onChange={(e) =>
                          handleToggleCurrentJob(index, e.target.checked)
                        }
                      />
                      <span className="text-[10px] text-gray-400 group-hover:text-indigo-500 transition-colors">
                        Trabajo actual
                      </span>
                    </label>
                  </div>
                  {item.to === "Presente" ? (
                    <div className="h-8 flex items-center">
                      <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md animate-in fade-in zoom-in-95 duration-200">
                        Presente
                      </span>
                    </div>
                  ) : (
                    <input
                      type="month"
                      value={item.to}
                      className="h-8 text-xs text-gray-600 outline-none bg-transparent border-b border-transparent focus:border-indigo-400 transition-all animate-in fade-in duration-200"
                      onChange={(e) =>
                        handleExperienceChange(index, "to", e.target.value)
                      }
                    />
                  )}
                </div>

                <textarea
                  placeholder="Descripción de logros..."
                  className="col-span-2 border rounded-lg p-2 text-xs bg-gray-50/50 focus:bg-white outline-none focus:ring-1 focus:ring-indigo-400"
                  rows={2}
                  onChange={(e) =>
                    handleExperienceChange(index, "description", e.target.value)
                  }
                />
              </div>
            )}
          />

          <DynamicSection
            title="Educación"
            items={formData.education}
            onAdd={() =>
              addItem("education", {
                schoolName: "",
                degree: "",
                description: "",
                from: "",
                to: "",
              })
            }
            onRemove={(index) => removeItem("education", index)}
            renderInputs={(item, index) => (
              <div className="grid grid-cols-2 gap-4">
                <input
                  placeholder="Institución"
                  className="border-b text-sm py-1 outline-none focus:border-indigo-400"
                  onChange={(e) =>
                    handleEducationChange(index, "schoolName", e.target.value)
                  }
                />
                <input
                  placeholder="Título / Grado"
                  className="border-b text-sm py-1 outline-none focus:border-indigo-400"
                  onChange={(e) =>
                    handleEducationChange(index, "degree", e.target.value)
                  }
                />
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-gray-400 uppercase">
                    Desde
                  </span>
                  <input
                    type="month"
                    className="text-xs text-gray-600 outline-none"
                    onChange={(e) =>
                      handleEducationChange(index, "from", e.target.value)
                    }
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-gray-400 uppercase font-medium">
                      Hasta
                    </span>
                    <label className="flex items-center gap-1 cursor-pointer group">
                      <input
                        type="checkbox"
                        className="w-3 h-3 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        checked={item.to === "En Curso"}
                        onChange={(e) =>
                          handleToggleCurrentEducation(index, e.target.checked)
                        }
                      />
                      <span className="text-[10px] text-gray-400 group-hover:text-indigo-500 transition-colors">
                        Aún cursando
                      </span>
                    </label>
                  </div>
                  {item.to === "En Curso" ? (
                    <div className="h-8 flex items-center">
                      <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md animate-in fade-in zoom-in-95 duration-200">
                        En Curso
                      </span>
                    </div>
                  ) : (
                    <input
                      type="month"
                      value={item.to}
                      className="h-8 text-xs text-gray-600 outline-none bg-transparent border-b border-transparent focus:border-indigo-400 transition-all animate-in fade-in duration-200"
                      onChange={(e) =>
                        handleEducationChange(index, "to", e.target.value)
                      }
                    />
                  )}
                </div>
                <textarea
                  placeholder="Descripción de logros..."
                  className="col-span-2 border rounded-lg p-2 text-xs bg-gray-50/50 focus:bg-white outline-none focus:ring-1 focus:ring-indigo-400"
                  rows={2}
                  onChange={(e) =>
                    handleEducationChange(index, "description", e.target.value)
                  }
                />
              </div>
            )}
          />

          <DynamicSection
            title="Habilidades"
            items={formData.skills}
            onAdd={() => addItem("skills", "")}
            onRemove={(index) => removeItem("skills", index)}
            renderInputs={(item, index) => (
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <input
                    value={item}
                    placeholder="Ej: React, TypeScript, Gestión de Proyectos..."
                    className="w-full border-b border-transparent hover:border-gray-200 focus:border-indigo-400 text-sm py-1 outline-none transition-colors bg-transparent"
                    onChange={(e) => handleSkillChange(index, e.target.value)}
                  />
                </div>
                <span className="text-[10px] font-mono text-gray-300">
                  #{index + 1}
                </span>
              </div>
            )}
          />

          <DynamicSection
            title="Referencias Personales"
            items={formData.personalReferences}
            onAdd={() =>
              addItem("personalReferences", {
                fullName: "",
                phone: "",
              })
            }
            onRemove={(index) => removeItem("personalReferences", index)}
            renderInputs={(_, index) => (
              <div className="grid grid-cols-2 gap-4">
                <input
                  placeholder="Nombre completo"
                  className="border-b text-sm py-1 outline-none focus:border-indigo-400"
                  onChange={(e) =>
                    handlePersonalReferenceChange(
                      index,
                      "fullName",
                      e.target.value
                    )
                  }
                />
                <input
                  placeholder="Télefono"
                  className="border-b text-sm py-1 outline-none focus:border-indigo-400"
                  onChange={(e) =>
                    handlePersonalReferenceChange(
                      index,
                      "phone",
                      e.target.value
                    )
                  }
                />
              </div>
            )}
          />

          {sended && error && (
            <div className="mb-6 flex items-center gap-2 text-red-500 bg-red-50/50 p-4 rounded-xl border border-red-100 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="h-1.5 w-1.5 rounded-full bg-red-500 shrink-0" />
              <p className="text-sm font-medium">
                {messageError || "Hubo un error al enviar los datos."}
              </p>
            </div>
          )}
          <div className="pt-10">
            {!disableButton ? (
              <button
                type="button"
                className="w-full bg-indigo-600 text-white py-4 rounded-xl font-semibold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                onClick={() => sendResumen(formData)}
                disabled={loading}
              >
                <Send size={18} />
                {loading ? "Enviando..." : "Finalizar y Enviar"}
              </button>
            ) : (
              <p className="text-xs text-red-600 italic text-center py-4 rounded-xl">
                Complete el formulario...
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
