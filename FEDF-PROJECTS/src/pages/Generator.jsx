import { useState, useRef } from "react";
import Barcode from "react-barcode";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";

function Generator() {

  const cardRef = useRef();
  const defaultCollegeLogo =
    "https://cdn-icons-png.flaticon.com/512/3177/3177440.png";

  const [student, setStudent] = useState({
    name: "",
    rollNumber: "",
    department: "",
    college: "ABC Engineering College",
    year: "",
    course: "",
    bloodGroup: "",
    phone: "",
    address: "",
    issueDate: "",
    expiryDate: "",
  });

  const [photo, setPhoto] = useState(null);
  const [collegeLogo, setCollegeLogo] = useState(defaultCollegeLogo);
  const [side, setSide] = useState("front");

  const selectedLogo = collegeLogo || defaultCollegeLogo;

  // Handle Input Change
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Photo Upload
  const handlePhoto = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPhoto(URL.createObjectURL(file));
    }
  };

  const handleCollegeLogo = (e) => {
    const file = e.target.files[0];

    if (file) {
      setCollegeLogo(URL.createObjectURL(file));
    }
  };

  // Download PDF
  const downloadPDF = async () => {
    const card = cardRef.current;

    const canvas = await html2canvas(card, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({ orientation: "landscape" });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    pdf.addImage(imgData, "PNG", 10, 10, pageWidth - 20, pageHeight - 20);
    pdf.save("student-id-card.pdf");
  };

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold text-center text-blue-900 mb-10">
        ID Card Generator
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        {/* FORM SECTION */}

        <div className="bg-white p-8 rounded-2xl shadow-xl">

          <h2 className="text-3xl font-bold text-cyan-600 mb-6">
            Student Details
          </h2>

          <div className="grid gap-4">
            <input
              type="text"
              name="name"
              placeholder="Student Name"
              className="w-full border p-3 rounded-lg"
              value={student.name}
              onChange={handleChange}
            />

            <input
              type="text"
              name="rollNumber"
              placeholder="Roll Number"
              className="w-full border p-3 rounded-lg"
              value={student.rollNumber}
              onChange={handleChange}
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              className="w-full border p-3 rounded-lg"
              value={student.department}
              onChange={handleChange}
            />

            <input
              type="text"
              name="college"
              placeholder="College Name"
              className="w-full border p-3 rounded-lg"
              value={student.college}
              onChange={handleChange}
            />

            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">College Logo</span>
                <input
                  type="file"
                  accept="image/*"
                  className="mt-2 w-full border p-3 rounded-lg"
                  onChange={handleCollegeLogo}
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="year"
                placeholder="Year"
                className="w-full border p-3 rounded-lg"
                value={student.year}
                onChange={handleChange}
              />
              <input
                type="text"
                name="course"
                placeholder="Course"
                className="w-full border p-3 rounded-lg"
                value={student.course}
                onChange={handleChange}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="bloodGroup"
                placeholder="Blood Group"
                className="w-full border p-3 rounded-lg"
                value={student.bloodGroup}
                onChange={handleChange}
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                className="w-full border p-3 rounded-lg"
                value={student.phone}
                onChange={handleChange}
              />
            </div>

            <textarea
              name="address"
              placeholder="Address"
              className="w-full border p-3 rounded-lg h-28"
              value={student.address}
              onChange={handleChange}
            />

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="issueDate"
                placeholder="Issue Date"
                className="w-full border p-3 rounded-lg"
                value={student.issueDate}
                onChange={handleChange}
              />
              <input
                type="text"
                name="expiryDate"
                placeholder="Expiry Date"
                className="w-full border p-3 rounded-lg"
                value={student.expiryDate}
                onChange={handleChange}
              />
            </div>

            <input
              type="file"
              accept="image/*"
              className="border p-3 rounded-lg"
              onChange={handlePhoto}
            />

            <button
              onClick={downloadPDF}
              className="w-full bg-blue-900 text-white py-3 rounded-lg text-xl mt-2"
            >
              Download PDF
            </button>
          </div>

        </div>

        {/* ID CARD */}

        <div className="space-y-6">
          <div className="bg-white p-4 rounded-2xl shadow-xl flex gap-3 justify-center">
            <button
              className={`px-5 py-3 rounded-full font-semibold ${
                side === "front"
                  ? "bg-blue-900 text-white"
                  : "bg-slate-100 text-slate-700"
              }`}
              onClick={() => setSide("front")}
            >
              Front
            </button>
            <button
              className={`px-5 py-3 rounded-full font-semibold ${
                side === "back"
                  ? "bg-blue-900 text-white"
                  : "bg-slate-100 text-slate-700"
              }`}
              onClick={() => setSide("back")}
            >
              Back
            </button>
          </div>

          <div ref={cardRef} className="flex justify-center">
            {side === "front" ? (
              <div className="bg-white w-[380px] rounded-2xl shadow-2xl overflow-hidden">
                <div className="bg-blue-900 text-white px-6 py-4 flex items-center justify-between">
                  <div>
                    <h1 className="text-xl font-bold">STUDENT ID CARD</h1>
                  </div>
                  <img
                    src={selectedLogo}
                    alt={student.college}
                    className="w-16 h-16 rounded-full border-2 border-white"
                  />
                </div>

                <div className="p-6">
                  <div className="flex gap-4 items-center">
                    <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-cyan-500">
                      <img
                        src={
                          photo ||
                          "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                        }
                        alt="student"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-2">
                      <p className="text-lg font-bold text-slate-800">
                        {student.name || "Student Name"}
                      </p>
                      <p className="text-sm text-slate-600">
                        {student.college || "ABC Engineering College"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-slate-700">
                    <div>
                      <p className="font-semibold">Roll Number</p>
                      <p>{student.rollNumber || "1MS23CS001"}</p>
                    </div>
                    <div>
                      <p className="font-semibold">Year</p>
                      <p>{student.year || "2024"}</p>
                    </div>
                    <div>
                      <p className="font-semibold">Department</p>
                      <p>{student.department || "Computer Science"}</p>
                    </div>
                    <div>
                      <p className="font-semibold">Course</p>
                      <p>{student.course || "B.Tech"}</p>
                    </div>
                    <div>
                      <p className="font-semibold">Blood Group</p>
                      <p>{student.bloodGroup || "O+"}</p>
                    </div>
                    <div>
                      <p className="font-semibold">Phone</p>
                      <p>{student.phone || "+91 98765 43210"}</p>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-slate-100 rounded-2xl">
                    <p className="text-sm font-semibold text-slate-700">Valid Through</p>
                    <p className="text-base text-slate-900">
                      {student.issueDate || "01/06/2024"} - {student.expiryDate || "31/05/2025"}
                    </p>
                  </div>

                  <div className="mt-6 flex justify-center">
                    <Barcode
                      value={student.rollNumber || "1MS23CS001"}
                      width={1.5}
                      height={45}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white w-[380px] rounded-2xl shadow-2xl overflow-hidden">
                <div className="bg-slate-800 text-white px-6 py-4 flex items-center justify-between">
                  <div>
                    <h1 className="text-xl font-bold">STUDENT ID CARD</h1>
                  </div>
                  <img
                    src={selectedLogo}
                    alt={student.college}
                    className="w-14 h-14 rounded-full border-2 border-white"
                  />
                </div>

                <div className="p-6 space-y-4 text-sm text-slate-700">
                  <div>
                    <p className="font-semibold">Address</p>
                    <p>{student.address || "123 College Road, City, State, 560001"}</p>
                  </div>

                  <div>
                    <p className="font-semibold">Emergency Contact</p>
                    <p>{student.phone || "+91 98765 43210"}</p>
                  </div>

                  <div>
                    <p className="font-semibold">Issued By</p>
                    <p>{student.college || "ABC Engineering College"}</p>
                  </div>

                  <div>
                    <p className="font-semibold">Terms</p>
                    <p>
                      This ID card must be worn at all times inside campus. Report if lost or stolen.
                    </p>
                  </div>

                  <div className="mt-4 bg-blue-50 border border-blue-200 rounded-2xl p-4 text-slate-800">
                    <p className="font-semibold">Authorized Signature</p>
                    <div className="mt-3 h-10 border-b border-slate-400" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}

export default Generator;