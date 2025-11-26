// src/components/ui/table.js
import React from 'react';
import clsx from 'clsx';

export function Table({ children, className }) {
  return <table className={clsx('min-w-full divide-y divide-gray-200 dark:divide-gray-800', className)}>{children}</table>;
}

export function TableHeader({ children, className }) {
  return <thead className={clsx('bg-gray-50 dark:bg-gray-800', className)}>{children}</thead>;
}

export function TableBody({ children, className }) {
  return <tbody className={clsx('bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800', className)}>{children}</tbody>;
}

export function TableRow({ children, className }) {
  return <tr className={clsx(className)}>{children}</tr>;
}

export function TableHead({ children, className }) {
  return <th className={clsx('px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider', className)}>{children}</th>;
}

export function TableCell({ children, className }) {
  return <td className={clsx('px-4 py-2 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300', className)}>{children}</td>;
}
