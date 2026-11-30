export interface TreeNode {
  name: string;
  href: string | null; // null for folders with no page of their own
  children: TreeNode[];
}