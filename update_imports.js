const fs = require('fs');
const path = require('path');

const replacements = [
  { file: "src/components/ProductCard.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/product"` },
  { file: "src/components/Navbar.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/auth"` },
  { file: "src/app/cart/page.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/cart"` },
  { file: "src/app/sell/page.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/product"` },
  { file: "src/app/register/page.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/auth"` },
  { file: "src/app/profile/edit/page.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/auth"` },
  { file: "src/app/product/[id]/edit/page.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/product"` },
  { file: "src/app/profile/address/new/page.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/address"` },
  { file: "src/app/page.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/product"` },
  { file: "src/app/profile/address/[id]/edit/page.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/address"` },
  { file: "src/app/login/page.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/auth"` },
  { file: "src/app/forum/[id]/page.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/forum"` },
  { file: "src/app/forum/[id]/edit/page.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/forum"` },
  { file: "src/app/forum/page.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/forum"` },
  { file: "src/app/forum/new/page.tsx", target: `"@/app/actions"`, replace: `"@/app/actions/forum"` },
];

for (const rep of replacements) {
  const filePath = path.join(__dirname, rep.file);
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(rep.target, rep.replace);
  fs.writeFileSync(filePath, content);
}

// Special case for profile/page.tsx
const profilePath = path.join(__dirname, 'src/app/profile/page.tsx');
let profileContent = fs.readFileSync(profilePath, 'utf8');
profileContent = profileContent.replace('import { getUserProfile, deleteAddress } from "@/app/actions";\nimport { logout } from "@/app/actions";', 
`import { getUserProfile, logout } from "@/app/actions/auth";\nimport { deleteAddress } from "@/app/actions/address";`);
fs.writeFileSync(profilePath, profileContent);

// Special case for product/[id]/page.tsx
const productPath = path.join(__dirname, 'src/app/product/[id]/page.tsx');
let productContent = fs.readFileSync(productPath, 'utf8');
productContent = productContent.replace('import { getProduct, addToCart } from "@/app/actions";',
`import { getProduct } from "@/app/actions/product";\nimport { addToCart } from "@/app/actions/cart";`);
fs.writeFileSync(productPath, productContent);

console.log("Imports updated successfully!");
