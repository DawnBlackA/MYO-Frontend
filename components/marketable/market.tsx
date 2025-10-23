"use client";

import type { Selection, SortDescriptor } from "@heroui/react";
import type { ColumnsKey, SafetyRating, Users } from "./data";
import type { Key } from "@react-types/shared";

import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Input,
  Button,
  RadioGroup,
  Radio,
  Chip,
  User,
  Pagination,
  Divider,
  Tooltip,
  useButton,
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@heroui/react";
import { SearchIcon } from "@heroui/shared-icons";
import React, { useMemo, useRef, useCallback, useState } from "react";
import { Icon } from "@iconify/react";
import { cn } from "@heroui/react";
import { useRouter } from "next/navigation";

import { useMemoizedCallback } from "./use-memoized-callback";

import { columns, INITIAL_VISIBLE_COLUMNS, users } from "./data";

import { EyeFilledIcon } from "./eye";
import { EditLinearIcon } from "./edit";
import { DeleteFilledIcon } from "./delete";
import { ArrowDownIcon } from "./arrow-down";
import { ArrowUpIcon } from "./arrow-up";

export default function Markets() {
  const router = useRouter();
  const [filterValue, setFilterValue] = useState("");
  const [selectedKeys, setSelectedKeys] = useState<Selection>(new Set([]));
  const [visibleColumns, setVisibleColumns] = useState<Selection>(
    new Set(INITIAL_VISIBLE_COLUMNS),
  );
  const [rowsPerPage] = useState(10);
  const [page, setPage] = useState(1);
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: "pool",
    direction: "ascending",
  });

  const [chainFilter, setChainFilter] = React.useState("all");
  const [safetyFilter, setSafetyFilter] = React.useState("all");
  const [protocolFilter, setProtocolFilter] = React.useState("all");

  const headerColumns = useMemo(() => {
    if (visibleColumns === "all") return columns;

    return columns
      .map((item) => {
        if (item.key === sortDescriptor.column) {
          return {
            ...item,
            sortDirection: sortDescriptor.direction,
          };
        }

        return item;
      })
      .filter((column) => Array.from(visibleColumns).includes(column.key));
  }, [visibleColumns, sortDescriptor]);

  const itemFilter = useCallback(
    (col: Users) => {
      let allChain = chainFilter === "all";
      let allSafety = safetyFilter === "all";
      let allProtocol = protocolFilter === "all";

      return (
        (allChain || chainFilter === col.pool.chain.toLowerCase()) &&
        (allSafety || safetyFilter === col.safety.toLowerCase()) &&
        (allProtocol || protocolFilter === col.pool.protocol.toLowerCase())
      );
    },
    [chainFilter, safetyFilter, protocolFilter],
  );

  const filteredItems = useMemo(() => {
    let filteredUsers = [...users];

    if (filterValue) {
      filteredUsers = filteredUsers.filter(
        (user) =>
          user.pool.name.toLowerCase().includes(filterValue.toLowerCase()) ||
          user.pool.protocol.toLowerCase().includes(filterValue.toLowerCase()),
      );
    }

    filteredUsers = filteredUsers.filter(itemFilter);

    return filteredUsers;
  }, [filterValue, itemFilter]);

  const pages = Math.ceil(filteredItems.length / rowsPerPage) || 1;

  const items = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;

    return filteredItems.slice(start, end);
  }, [page, filteredItems, rowsPerPage]);

  const sortedItems = useMemo(() => {
    return [...items].sort((a: Users, b: Users) => {
      const col = sortDescriptor.column as keyof Users;

      let first: any = a[col];
      let second: any = b[col];

      if (col === "pool") {
        first = a.pool.name;
        second = b.pool.name;
      }

      const cmp = first < second ? -1 : first > second ? 1 : 0;

      return sortDescriptor.direction === "descending" ? -cmp : cmp;
    });
  }, [sortDescriptor, items]);

  const filterSelectedKeys = useMemo(() => {
    if (selectedKeys === "all") return selectedKeys;
    let resultKeys = new Set<Key>();

    if (filterValue) {
      filteredItems.forEach((item) => {
        const stringId = String(item.id);

        if ((selectedKeys as Set<string>).has(stringId)) {
          resultKeys.add(stringId);
        }
      });
    } else {
      resultKeys = selectedKeys;
    }

    return resultKeys;
  }, [selectedKeys, filteredItems, filterValue]);

  const handlePoolClick = useMemoizedCallback(() => {
    setSortDescriptor({
      column: "pool",
      direction:
        sortDescriptor.direction === "ascending" ? "descending" : "ascending",
    });
  });

  const eyesRef = useRef<HTMLButtonElement | null>(null);
  const editRef = useRef<HTMLButtonElement | null>(null);
  const deleteRef = useRef<HTMLButtonElement | null>(null);
  const { getButtonProps: getEyesProps } = useButton({ ref: eyesRef });
  const { getButtonProps: getEditProps } = useButton({ ref: editRef });
  const { getButtonProps: getDeleteProps } = useButton({ ref: deleteRef });
  const getPoolInfoProps = useMemoizedCallback(() => ({
    onClick: handlePoolClick,
  }));

  const renderCell = useMemoizedCallback(
    (user: Users, columnKey: React.Key) => {
      const userKey = columnKey as ColumnsKey;

      const cellValue = user[userKey as unknown as keyof Users];

      switch (userKey) {
        case "pool":
          return (
            <div className="flex items-center gap-2">
              <img
                src={user.pool.logo}
                alt={user.pool.protocol}
                className="h-8 w-8 rounded-full"
              />
              <div>
                <p className="text-sm font-semibold text-default-foreground">
                  {user.pool.name}
                </p>
                <p className="text-xs text-default-400">
                  {user.pool.protocol} • {user.pool.chain}
                </p>
              </div>
            </div>
          );
        case "wallet":
          return (
            <div className="text-sm text-default-foreground">
              {user.wallet.toLocaleString("en-US")}
            </div>
          );
        case "deposited":
          return (
            <div className="text-sm text-default-foreground">
              $
              {user.deposited.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </div>
          );
        case "currentAPY":
          return (
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold text-success">
                {user.currentAPY.toFixed(2)}%
              </span>
            </div>
          );
        case "daily":
          return (
            <div className="text-sm text-default-foreground">
              $
              {user.daily.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </div>
          );
        case "tvl":
          return (
            <div className="text-sm text-default-foreground">
              ${(user.tvl / 1000000).toFixed(2)}M
            </div>
          );
        case "safety":
          const safetyColors: Record<SafetyRating, string> = {
            High: "text-success",
            Medium: "text-warning",
            Low: "text-danger",
            Unknown: "text-default-400",
          };
          return (
            <Chip
              className={cn("capitalize", safetyColors[user.safety])}
              size="sm"
              variant="flat"
            >
              {user.safety}
            </Chip>
          );
        default:
          return String(cellValue);
      }
    },
  );

  const onNextPage = useMemoizedCallback(() => {
    if (page < pages) {
      setPage(page + 1);
    }
  });

  const onPreviousPage = useMemoizedCallback(() => {
    if (page > 1) {
      setPage(page - 1);
    }
  });

  const onSearchChange = useMemoizedCallback((value?: string) => {
    if (value) {
      setFilterValue(value);
      setPage(1);
    } else {
      setFilterValue("");
    }
  });

  const onSelectionChange = useMemoizedCallback((keys: Selection) => {
    if (keys === "all") {
      setSelectedKeys(keys);
    } else if (keys.size === 0) {
      setSelectedKeys(new Set());
    } else {
      // Get the selected item ID
      const selectedId = Array.from(keys)[0] as string;

      // Find the selected pool
      const selectedPool = users.find((user) => String(user.id) === selectedId);

      if (selectedPool) {
        // Navigate to the pool detail page
        // Convert pool name to URL-friendly format (lowercase, replace spaces with hyphens)
        const poolSlug = selectedPool.pool.name
          .toLowerCase()
          .replace(/\s+/g, "-");
        router.push(`/value/${poolSlug}`);
      }

      setSelectedKeys(keys);
    }
  });

  const topContent = useMemo(() => {
    return (
      <div className="flex items-center gap-4 overflow-auto px-[6px] py-[4px]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-4">
            <Input
              className="min-w-[200px]"
              endContent={
                <SearchIcon className="text-default-400" width={16} />
              }
              placeholder="Search"
              size="sm"
              value={filterValue}
              onValueChange={onSearchChange}
            />
            <div>
              <Popover placement="bottom">
                <PopoverTrigger>
                  <Button
                    className="bg-default-100 text-default-800"
                    size="sm"
                    startContent={
                      <Icon
                        className="text-default-400"
                        icon="solar:tuning-2-linear"
                        width={16}
                      />
                    }
                  >
                    Filter
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80">
                  <div className="flex w-full flex-col gap-6 px-2 py-4">
                    <RadioGroup
                      label="Chain"
                      value={chainFilter}
                      onValueChange={setChainFilter}
                    >
                      <Radio value="all">All</Radio>
                      <Radio value="ethereum">Ethereum</Radio>
                      <Radio value="polygon">Polygon</Radio>
                      <Radio value="arbitrum">Arbitrum</Radio>
                      <Radio value="optimism">Optimism</Radio>
                      <Radio value="bsc">BSC</Radio>
                      <Radio value="avalanche">Avalanche</Radio>
                    </RadioGroup>

                    <RadioGroup
                      label="Safety Rating"
                      value={safetyFilter}
                      onValueChange={setSafetyFilter}
                    >
                      <Radio value="all">All</Radio>
                      <Radio value="high">High</Radio>
                      <Radio value="medium">Medium</Radio>
                      <Radio value="low">Low</Radio>
                      <Radio value="unknown">Unknown</Radio>
                    </RadioGroup>

                    <RadioGroup
                      label="Protocol"
                      value={protocolFilter}
                      onValueChange={setProtocolFilter}
                    >
                      <Radio value="all">All</Radio>
                      <Radio value="uniswap">Uniswap</Radio>
                      <Radio value="aave">Aave</Radio>
                      <Radio value="compound">Compound</Radio>
                      <Radio value="curve">Curve</Radio>
                      <Radio value="balancer">Balancer</Radio>
                    </RadioGroup>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            <div>
              <Dropdown>
                <DropdownTrigger>
                  <Button
                    className="bg-default-100 text-default-800"
                    size="sm"
                    startContent={
                      <Icon
                        className="text-default-400"
                        icon="solar:sort-linear"
                        width={16}
                      />
                    }
                  >
                    Sort
                  </Button>
                </DropdownTrigger>
                <DropdownMenu
                  aria-label="Sort"
                  items={headerColumns.filter(
                    (c) => !["actions"].includes(c.uid),
                  )}
                >
                  {(item) => (
                    <DropdownItem
                      key={item.uid}
                      onPress={() => {
                        setSortDescriptor({
                          column: item.uid,
                          direction:
                            sortDescriptor.direction === "ascending"
                              ? "descending"
                              : "ascending",
                        });
                      }}
                    >
                      {item.label}
                    </DropdownItem>
                  )}
                </DropdownMenu>
              </Dropdown>
            </div>
            <div>
              <Dropdown closeOnSelect={false}>
                <DropdownTrigger>
                  <Button
                    className="bg-default-100 text-default-800"
                    size="sm"
                    startContent={
                      <Icon
                        className="text-default-400"
                        icon="solar:sort-horizontal-linear"
                        width={16}
                      />
                    }
                  >
                    Columns
                  </Button>
                </DropdownTrigger>
                <DropdownMenu
                  disallowEmptySelection
                  aria-label="Columns"
                  items={columns.filter((c) => !["actions"].includes(c.uid))}
                  selectedKeys={visibleColumns}
                  selectionMode="multiple"
                  onSelectionChange={setVisibleColumns}
                >
                  {(item) => (
                    <DropdownItem key={item.uid}>{item.label}</DropdownItem>
                  )}
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>

          <Divider className="h-5" orientation="vertical" />

          <div className="text-default-800 text-sm whitespace-nowrap">
            {filterSelectedKeys === "all"
              ? "All items selected"
              : `${filterSelectedKeys.size} Selected`}
          </div>

          {(filterSelectedKeys === "all" || filterSelectedKeys.size > 0) && (
            <Dropdown>
              <DropdownTrigger>
                <Button
                  className="bg-default-100 text-default-800"
                  endContent={
                    <Icon
                      className="text-default-400"
                      icon="solar:alt-arrow-down-linear"
                    />
                  }
                  size="sm"
                  variant="flat"
                >
                  Selected Actions
                </Button>
              </DropdownTrigger>
              <DropdownMenu aria-label="Selected Actions">
                <DropdownItem key="send-email">Send email</DropdownItem>
                <DropdownItem key="pay-invoices">Pay invoices</DropdownItem>
                <DropdownItem key="bulk-edit">Bulk edit</DropdownItem>
                <DropdownItem key="end-contract">End contract</DropdownItem>
              </DropdownMenu>
            </Dropdown>
          )}
        </div>
      </div>
    );
  }, [
    filterValue,
    visibleColumns,
    filterSelectedKeys,
    headerColumns,
    sortDescriptor,
    chainFilter,
    safetyFilter,
    protocolFilter,
    setChainFilter,
    setSafetyFilter,
    setProtocolFilter,
    onSearchChange,
    setVisibleColumns,
  ]);

  const topBar = useMemo(() => {
    return (
      <div className="mb-[18px] flex items-center justify-between">
        <div className="flex w-[226px] items-center gap-2">
          <h1 className="text-2xl leading-[32px] font-bold">DeFi Pools</h1>
          <Chip
            className="text-default-500 hidden items-center sm:flex"
            size="sm"
            variant="flat"
          >
            {users.length}
          </Chip>
        </div>
        <Button
          color="primary"
          endContent={<Icon icon="solar:add-circle-bold" width={20} />}
        >
          Add Pool
        </Button>
      </div>
    );
  }, []);

  const bottomContent = useMemo(() => {
    return (
      <div className="flex flex-col items-center justify-between gap-2 px-2 py-2 sm:flex-row">
        <Pagination
          isCompact
          showControls
          showShadow
          color="primary"
          page={page}
          total={pages}
          onChange={setPage}
        />
        <div className="flex items-center justify-end gap-6">
          <span className="text-small text-default-400">
            {filterSelectedKeys === "all"
              ? "All items selected"
              : `${filterSelectedKeys.size} of ${filteredItems.length} selected`}
          </span>
          <div className="flex items-center gap-3">
            <Button
              isDisabled={page === 1}
              size="sm"
              variant="flat"
              onPress={onPreviousPage}
            >
              Previous
            </Button>
            <Button
              isDisabled={page === pages}
              size="sm"
              variant="flat"
              onPress={onNextPage}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    );
  }, [
    filterSelectedKeys,
    page,
    pages,
    filteredItems.length,
    onPreviousPage,
    onNextPage,
  ]);

  return (
    <div className="h-full w-full p-6">
      {/* {topBar} */}
      <Table
        isHeaderSticky
        aria-label="Example table with custom cells, pagination and sorting"
        bottomContent={bottomContent}
        bottomContentPlacement="outside"
        classNames={{
          td: "before:bg-transparent",
        }}
        selectedKeys={filterSelectedKeys}
        selectionMode="single"
        sortDescriptor={sortDescriptor}
        topContent={topContent}
        topContentPlacement="outside"
        onSelectionChange={onSelectionChange}
        onSortChange={setSortDescriptor}
      >
        <TableHeader columns={headerColumns}>
          {(column: any) => (
            <TableColumn key={column.uid} align="start">
              {column.uid === "pool" ? (
                <div
                  {...getPoolInfoProps()}
                  className="flex w-full cursor-pointer items-center justify-between"
                >
                  {column.label}
                  {column.sortDirection === "ascending" ? (
                    <ArrowUpIcon className="text-default-400" />
                  ) : (
                    <ArrowDownIcon className="text-default-400" />
                  )}
                </div>
              ) : (
                column.label
              )}
            </TableColumn>
          )}
        </TableHeader>
        <TableBody emptyContent={"No pools found"} items={sortedItems}>
          {(item) => (
            <TableRow key={item.id}>
              {(columnKey) => (
                <TableCell>{renderCell(item, columnKey)}</TableCell>
              )}
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
