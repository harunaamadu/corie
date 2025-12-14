"use client";

import { Button } from "../ui/button";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingCart, User } from "lucide-react";

import { motion } from "framer-motion";

interface HeaderActionsProps {
  link: string;
  label: string;
  icon?: React.ReactNode;
}

function HeaderActionItem({ link, label, icon }: HeaderActionsProps) {
  return (
    <Link href={link} className="flex items-center gap-1">
      <Button variant="ghost" size="icon">
        {icon}
      </Button>
      <span className="text-xs font-medium capitalize">{label}</span>
    </Link>
  );
}

function MobileActionButtons({ link, label, icon }: HeaderActionsProps) {
  return (
    <div className="flex lg:hidden gap-4">
      <Link href={link} className="flex items-center gap-1">
        <Button variant="ghost" size="icon">
          {icon}
        </Button>
        <span className="text-xs font-medium capitalize hidden sm:block">{label}</span>
      </Link>
    </div>
  );
}

const HeaderActions: React.FC = () => {
  return (
    <>
      <div className="hidden lg:flex items-center gap-4">
        <HeaderActionItem
          link="/cart"
          label="Cart"
          icon={<ShoppingCart size={16} />}
        />
        <HeaderActionItem
          link="/favourites"
          label="Wishlist"
          icon={<Heart size={16} />}
        />
        <HeaderActionItem
          link="/signin"
          label="Login"
          icon={<User size={16} />}
        />
      </div>

      <motion.div
        className="flex lg:hidden items-center gap-4 max-md-sm-screen"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeOut", delay: 0.5 }}
      >
        <MobileActionButtons
          link="/cart"
          label="Cart"
          icon={<ShoppingCart size={16} />}
        />
        <MobileActionButtons
          link="/favourites"
          label="Wishlist"
          icon={<Heart size={16} />}
        />
        <MobileActionButtons
          link="/signin"
          label="Login"
          icon={<User size={16} />}
        />

        <div className="flex lg:hidden">
          <Button variant="ghost" size="icon">
            <Menu size={20} />
          </Button>
        </div>
      </motion.div>
    </>
  );
};

export default HeaderActions;
