import '../styles/globals.css'
import Navbar from '../components/Navbar'

export const metadata={title:'ARESVIELS',description:'Myntra-style fashion store'}

export default function RootLayout({children}) {
  return (<html lang="en"><body><Navbar/><main>{children}</main></body></html>);
}