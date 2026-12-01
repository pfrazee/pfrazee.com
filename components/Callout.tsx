const Callout = ({ children, small }) => (
  <div className="md px-4 py-2">
    <div className={`rounded-md bg-gray-50 px-6 py-1 dark:border-gray-700 dark:bg-gray-900 ${small ? 'text-sm' : ''}`}>
      {children}
    </div>
  </div>
)

export default Callout
