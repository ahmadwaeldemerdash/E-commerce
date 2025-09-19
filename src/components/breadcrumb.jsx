import { Link, useLocation } from "react-router-dom"
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"


export default function DemoBreadcrumb() {
  const location = useLocation()
  const pathname = location.pathname.split("/").filter(Boolean)
  if (!location.pathname.startsWith("/products") && !location.pathname.startsWith("/cart")) {
    return null
  }
  
    const breadCrumbItems = pathname.map((segment, index) => {
    const to = "/" + pathname.slice(0, index + 1).join("/")
    const isLast = segment === "productDetails"
    
    return (
      <>
      {isLast ? <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <span className="text-lg font-bold text-black">{segment}</span>
          </BreadcrumbLink>
        </BreadcrumbItem> : 
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link to={to} className="text-lg">{segment}</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>}
        {!isLast ?  <BreadcrumbSeparator /> : null}
      
    </>
  )
   
})
  
  return (
    <div className="flex gap-4 items-center ml-8 font-Satoshi">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink className="text-lg"><Link to={"/"}>Home</Link></BreadcrumbLink>
          </BreadcrumbItem>
        <BreadcrumbSeparator />
        
        {breadCrumbItems.slice(0,2)}
        
        </BreadcrumbList>
      </Breadcrumb>
    </div>
    
  )
  
}
