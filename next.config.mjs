import nextra from 'nextra'

export default nextra({})({
  output: 'export',
  basePath: '/my-knowledge',
  trailingSlash: true,
  images: { unoptimized: true }
})
