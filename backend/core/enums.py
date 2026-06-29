import enum

class Status(enum.Enum):
    new = "new"
    in_progress = "in_progress"
    done = "done"

STATUS_LABELS = {
    Status.new: "Новый",
    Status.in_progress: "В работе",
    Status.done: "Готово",
}

class Priority(enum.Enum):
    low="low"
    normal="normal"
    high="high"

PRIORITY_LABELS = {
    Priority.low: "Низкий",
    Priority.normal: "Средний",
    Priority.high: "Высокий",
}

class Sort(enum.Enum):
    date="date"
    priority="priority"

SORT_LABELS = {
    Sort.date: "По дате",
    Sort.priority: "По приоритету"
}

class Order(enum.Enum):
    desc="desc"
    asc="asc"

ORDER_LABELS = {
    Order.desc: "По убыванию",
    Order.asc: "По возрастанию"
}