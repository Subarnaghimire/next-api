import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import React from 'react'

const layout = ({children}) => {
  return (
    <html>
      <body>
        {children}
      </body>
    </html>
  )
}

export default layout