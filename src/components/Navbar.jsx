import { Disclosure, DisclosureButton, DisclosurePanel, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline';
import {
	User, Briefcase, Home, Mail, ChevronDown, ChevronUp, Code, GraduationCap, Heart,
	Menu, X, Bell
} from 'lucide-react';
import {useEffect, useRef, useState} from "react";
import { classNames } from "../utils/classNames";

const Navbar = ({ currentPage, setPage }) => {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [profileMenuOpen, setProfileMenuOpen] = useState(false);
	const profileMenuRef = useRef(null);

	// Close profile menu when clicking outside
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
				setProfileMenuOpen(false);
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const navigation = [
		{ name: 'Home', id: 'home' },
		{ name: 'About', id: '#about' },
		{ name: 'Projects', id: 'projects' },
	];

	return (
		<nav className="fixed top-0 left-0 right-0 bg-gray-800/95 backdrop-blur-sm border-b border-white/10 z-50">
			<div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
				<div className="relative flex h-16 items-center justify-between">

					{/* Mobile menu button */}
					<div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
						<button
							onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
							className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
						>
							<span className="sr-only">Open main menu</span>
							{mobileMenuOpen ? (
								<X className="block h-6 w-6" aria-hidden="true" />
							) : (
								<Menu className="block h-6 w-6" aria-hidden="true" />
							)}
						</button>
					</div>

					<div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
						<div className="flex shrink-0 items-center">
							{/* Logo / Brand */}
							<div
								className="h-8 w-auto flex items-center gap-2 cursor-pointer"
								onClick={() => setPage('home')}
							>
								<div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold">A</div>
								<span className="text-white font-bold hidden md:block">Alex.Dev</span>
							</div>
						</div>

						{/* Desktop Navigation */}
						<div className="hidden sm:ml-6 sm:block">
							<div className="flex space-x-4">
								{navigation.map((item) => {
									const isCurrent = currentPage === item.id;
									return (
										<button
											key={item.name}
											onClick={() => setPage(item.id)}
											aria-current={isCurrent ? 'page' : undefined}
											className={classNames(
												isCurrent ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
												'rounded-md px-3 py-2 text-sm font-medium transition-colors',
											)}
										>
											{item.name}
										</button>
									);
								})}
							</div>
						</div>
					</div>

					<div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
						<button
							type="button"
							className="relative rounded-full bg-gray-800 p-1 text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800"
						>
							<span className="absolute -inset-1.5" />
							<span className="sr-only">View notifications</span>
							<Bell className="h-6 w-6" aria-hidden="true" />
						</button>

						{/* Profile dropdown */}
						<div className="relative ml-3" ref={profileMenuRef}>
							<div>
								<button
									onClick={() => setProfileMenuOpen(!profileMenuOpen)}
									className="relative flex rounded-full bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800"
								>
									<span className="absolute -inset-1.5" />
									<span className="sr-only">Open user menu</span>
									<img
										alt=""
										src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
										className="h-8 w-8 rounded-full"
									/>
								</button>
							</div>

							{/* Dropdown Menu Panel */}
							{profileMenuOpen && (
								<div
									className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none animate-fadeIn"
								>
									<a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Your Profile</a>
									<a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Settings</a>
									<a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Sign out</a>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>

			{/* Mobile menu panel */}
			{mobileMenuOpen && (
				<div className="sm:hidden bg-gray-800 border-t border-gray-700">
					<div className="space-y-1 px-2 pt-2 pb-3">
						{navigation.map((item) => {
							const isCurrent = currentPage === item.id;
							return (
								<button
									key={item.name}
									onClick={() => {
										setPage(item.id);
										setMobileMenuOpen(false);
									}}
									aria-current={isCurrent ? 'page' : undefined}
									className={classNames(
										isCurrent ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
										'block rounded-md px-3 py-2 text-base font-medium w-full text-left',
									)}
								>
									{item.name}
								</button>
							);
						})}
					</div>
				</div>
			)}
		</nav>
	)
}
export default Navbar;