export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-serif font-semibold mb-4">About</h3>
            <p className="text-gray-300 text-sm">
              A calm, minimal parenting companion inspired by Waldorf education
              principles.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-serif font-semibold mb-4">Future Features</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>• AI-generated weekly rhythms</li>
              <li>• Parent journaling</li>
              <li>• Printable activity cards</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-serif font-semibold mb-4">Get Started</h3>
            <p className="text-gray-300 text-sm">
              Begin planning your family's rhythmic routine today.
            </p>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; {currentYear} Waldorf Parent Support. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
