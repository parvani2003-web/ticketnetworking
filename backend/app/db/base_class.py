# from sqlalchemy.orm import dec

from sqlalchemy.ext.declarative import as_declarative, declared_attr

@as_declarative()
class Base:
    id: any
    __name__: str

    # automatically sets table name = lowercase class name if not defined
    @declared_attr
    def __tablename__(cls) -> str:
        return cls.__name__.lower()

