import React from 'react';
import { Pagination as AntPagination } from 'antd';
import { PaginationInfo } from '../../types';

interface PaginationProps {
  pagination: PaginationInfo;
  onChange: (page: number, pageSize: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ pagination, onChange }) => {
  return (
    <div className="pagination-wrapper">
      <AntPagination
        current={pagination.current}
        pageSize={pagination.pageSize}
        total={pagination.total}
        onChange={onChange}
        onShowSizeChange={onChange}
        showSizeChanger
        showQuickJumper
        showTotal={(total) => `共 ${total} 条`}
        pageSizeOptions={['12', '24', '48', '96']}
      />
    </div>
  );
};

export default Pagination;


