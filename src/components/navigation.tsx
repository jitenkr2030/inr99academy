"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useAuth } from "@/contexts/auth-context"
import { AuthModal } from "@/components/auth-modal"
import { BandwidthToggle } from "@/components/bandwidth-toggle"
import { Smartphone, User, LogOut, Settings, BookOpen, CreditCard, Trophy, Award, MessageCircle, Shield } from "lucide-react"
import Link from "next/link"
import { CategoriesDropdown } from "@/components/categories-dropdown"

export function Navigation() {
  const { user, isAuthenticated, login, logout, showAuthModal, hideAuthModal, isAuthModalOpen } = useAuth()

  const handleAuthSuccess = (userData: any) => {
    login(userData)
  }

  return (
    <>
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-orange-500 text-white p-2 rounded-lg">
                <BookOpen className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold text-gray-900">INR99.Academy</span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <CategoriesDropdown />
              <Link href="/courses" className="text-gray-600 hover:text-orange-500 transition-colors">
                Courses
              </Link>
              <Link href="/learning-paths" className="text-gray-600 hover:text-orange-500 transition-colors">
                Learning Paths
              </Link>
              <Link href="/community" className="text-gray-600 hover:text-orange-500 transition-colors">
                Community
              </Link>
              <Link href="/subscription" className="text-gray-600 hover:text-orange-500 transition-colors">
                Pricing
              </Link>
              <Link href="#" className="text-gray-600 hover:text-orange-500 transition-colors">
                About
              </Link>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              {/* Bandwidth Toggle */}
              <BandwidthToggle />
              
              {/* Auth Section */}
              {isAuthenticated && user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatar} alt={user.name || user.mobileNumber} />
                        <AvatarFallback>
                          {user.name 
                            ? user.name.charAt(0).toUpperCase() 
                            : user.mobileNumber.slice(-2)
                          }
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <div className="flex flex-col space-y-1 p-2">
                      <p className="text-sm font-medium leading-none">
                        {user.name || 'User'}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.mobileNumber}
                      </p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard">
                        <BookOpen className="mr-2 h-4 w-4" />
                        <span>My Learning</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/learning-ledger">
                        <Trophy className="mr-2 h-4 w-4" />
                        <span>Learning Ledger</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/certificates">
                        <Award className="mr-2 h-4 w-4" />
                        <span>Certificates</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/community">
                        <MessageCircle className="mr-2 h-4 w-4" />
                        <span>Community</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/subscription">
                        <CreditCard className="mr-2 h-4 w-4" />
                        <span>Subscription</span>
                      </Link>
                    </DropdownMenuItem>
                    {user?.id === 'admin' && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <Link href="/admin">
                            <Shield className="mr-2 h-4 w-4" />
                            <span>Admin Dashboard</span>
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Settings</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button 
                  onClick={showAuthModal}
                  className="bg-orange-500 hover:bg-orange-600 text-white"
                >
                  <Smartphone className="h-4 w-4 mr-2" />
                  Login / Signup
                </Button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={hideAuthModal}
        onAuthSuccess={handleAuthSuccess}
      />
    </>
  )
}