import React from "react";

function Page() {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center ">
      <div className="bg-white shadow-lg rounded-lg max-w-xl w-full p-8 border">  
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Contact Us
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Have questions about our products or recipes?  
          We’d love to hear from you.
        </p>

        <div className="mb-6">
          <h3 className="font-semibold text-lg text-gray-700 mb-2">
            📍 Address
          </h3>
          <p className="text-gray-600">
              5th Floor, Tech Park Tower,
              OMR Road, Sholinganallur,
              Chennai, Tamil Nadu, India
            </p>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-lg text-gray-700 mb-2">
            📞 Call Us
          </h3>
          <p className="text-gray-600">+91 9876543210</p>
        </div>

        <div>
          <h3 className="font-semibold text-lg text-gray-700 mb-2">
            ✉️ Email
          </h3>
          <p className="text-gray-600">support@productsrecipes.com</p>
        </div>

      </div>
    </div>
  );
}

export default Page;

